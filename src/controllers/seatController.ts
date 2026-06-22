import { Request, Response } from "express";
import Seat from "../models/seat";
import Bus from "../models/bus";
import Trip from "../models/trip";
import Reservation from "../models/reservation";

export const getSeatsByBusId = async ( req: Request,res: Response) => {
  try {
  const bus = await Bus.findByPk(Number(req.params.busId));
  if (!bus) {
      return res.status(404).json({
        success: false,
        message: "Bus not found",
      });
    }
    const seats = await Seat.findAll({
      where: {
        busId: req.params.busId,
      },
      order: [["seatNumber", "ASC"]],
    });

    return res.status(200).json({
      success: true,
      count: seats.length,
      seats,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const getSeatById = async (
  req: Request,
  res: Response
)=> {
  try {
    const seat = await Seat.findByPk(Number(req.params.id));

    if (!seat) {
      return res.status(404).json({
        success: false,
        message: "Seat not found",
      });
    }

    return res.status(200).json({
      success: true,
      seat,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


// };


export const getSeatsByTripId = async (
  req: Request,
  res: Response
) => {
  try {
    const tripId = Number(req.params.tripId);

    const trip: any = await Trip.findByPk(tripId);

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    const seats: any = await Seat.findAll({
      where: {
        busId: trip.busId,
      }

    });

    const reservations: any = await Reservation.findAll({
      where: {
        tripId: trip.id,
        status: "RESERVED",
      },
    });

    const result = [];

    for (let i = 0; i < seats.length; i++) {
      let status = "AVAILABLE";

      for (let j = 0; j < reservations.length; j++) {
        if (reservations[j].seatId === seats[i].id) {
          status = "BOOKED";
          break;
        }
      }

      result.push({
        seatId: seats[i].id,
        seatNumber: seats[i].seatNumber,
        status,
      });
    }

    return res.status(200).json({
      success: true,
      seats: result,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};