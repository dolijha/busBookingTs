"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelBooking = exports.getMyBookings = exports.bookSeats = void 0;
const reservation_1 = __importDefault(require("../models/reservation"));
const trip_1 = __importDefault(require("../models/trip"));
const seat_1 = __importDefault(require("../models/seat"));
const bus_1 = __importDefault(require("../models/bus"));
// Book Seats
const bookSeats = async (req, res) => {
    try {
        const { tripId, seatNumbers } = req.body;
        if (!tripId ||
            !seatNumbers ||
            !Array.isArray(seatNumbers) ||
            seatNumbers.length === 0) {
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
        const trip = await trip_1.default.findByPk(tripId, {
            include: [bus_1.default],
        });
        if (!trip) {
            return res.status(404).json({
                success: false,
                message: "Trip not found",
            });
        }
        const seats = await seat_1.default.findAll({
            where: {
                busId: trip.busId,
            },
        });
        const seatMap = {};
        for (const seat of seats) {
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
            const alreadyBooked = await reservation_1.default.findOne({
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
            const reservation = await reservation_1.default.create({
                userId: req.user.id,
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
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};
exports.bookSeats = bookSeats;
// Get My Bookings
const getMyBookings = async (req, res) => {
    try {
        const reservations = await reservation_1.default.findAll({
            where: {
                userId: req.user.id,
                status: "RESERVED",
            },
        });
        const bookingData = [];
        for (const reservation of reservations) {
            const trip = await trip_1.default.findByPk(reservation.tripId);
            const bus = await bus_1.default.findByPk(trip.busId);
            const seat = await seat_1.default.findByPk(reservation.seatId);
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
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};
exports.getMyBookings = getMyBookings;
// Cancel Booking
const cancelBooking = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const reservation = await reservation_1.default.findByPk(id);
        if (!reservation) {
            return res.status(404).json({
                success: false,
                message: "Reservation not found",
            });
        }
        if (reservation.userId !== req.user.id) {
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
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};
exports.cancelBooking = cancelBooking;
//# sourceMappingURL=reversationContoller.js.map