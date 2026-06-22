import { Request, Response } from "express";
import Reservation from "../models/reservation";
import Trip from "../models/trip";
import Seat from "../models/seat";
import Bus from "../models/bus";

export const bookSeats = async (
  req: Request,
  res: Response
) => {
  try {
    const { tripId, seatNumbers } = req.body;

    if (!tripId ||!seatNumbers ||!Array.isArray(seatNumbers) ||seatNumbers.length === 0) {
      return res.status(400).json({
        success: false,
        message: "TripId and seatNumbers are required",
      });
    }

    // Duplicate seats check
    if (new Set(seatNumbers).size !== seatNumbers.length) {
      return res.status(400).json({
        success: false,
        message: "Duplicate seat numbers are not allowed",
      });
    }

    const trip: any = await Trip.findByPk(tripId, {
      include: Bus,
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    const seats = await Seat.findAll({
      where: {
        busId: trip.busId,
      },
    });

    const seatMap: Record<number, number> = {};

    for (const seat of seats as any[]) {
      seatMap[seat.seatNumber] = seat.id;
    }

    const reservations = [];

    for (const seatNumber of seatNumbers) {
      const seatId = seatMap[seatNumber];

      if (!seatId) {
        return res.status(400).json({
          success: false,
          message: `Seat ${seatNumber} does not exist`,
        });
      }

      const alreadyBooked = await Reservation.findOne({
        where: {
          tripId,
          seatId,
          status: "RESERVED",
        },
      });

      if (alreadyBooked) {
        return res.status(400).json({
          success: false,
          message: `Seat ${seatNumber} is already booked`,
        });
      }

      const reservation = await Reservation.create({
        userId: (req as any).user.id,
        tripId,
        seatId,
        status: "RESERVED",
      });

      reservations.push(reservation);
    }

    return res.status(201).json({
      success: true,
      message: "Seats booked successfully",
      busName: trip.Bus?.busName,
      bookedSeats: seatNumbers,
      reservations,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Get My Bookings
export const getMyBookings = async (
  req: Request,
  res: Response
) => {
  try {
    const reservations = await Reservation.findAll({
      where: {
        userId: (req as any).user.id,
        status: "RESERVED",
      },
    });

    const bookingData = [];

    for (const reservation of reservations as any[]) {
      const trip: any = await Trip.findByPk(reservation.tripId);
      const bus: any = await Bus.findByPk(trip.busId);
      const seat: any = await Seat.findByPk(reservation.seatId);

      bookingData.push({
        reservationId: reservation.id,
        status: reservation.status,
        trip: {
          id: trip.id,
          journeyDate: trip.journeyDate,
          departureTime: trip.departureTime,
        },
        bus: {
          busName: bus.busName,
        },
        seat: {
          seatNumber: seat.seatNumber,
        },
      });
    }

    return res.status(200).json({
      success: true,
      count: bookingData.length,
      reservations: bookingData,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Cancel Booking
export const cancelBooking = async (
  req: Request,
  res: Response
)=> {
  try {
    const id=Number(req.params.id);
    const reservation: any = await Reservation.findByPk(id);

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found",
      });
    }

    if (reservation.userId !== (req as any).user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (reservation.status === "CANCELLED") {
      return res.status(400).json({
        success: false,
        message: "Booking already cancelled",
      });
    }

    reservation.status = "CANCELLED";
    await reservation.save();

    return res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};