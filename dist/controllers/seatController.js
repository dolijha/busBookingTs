"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSeatsByTripId = exports.getSeatById = exports.getSeatsByBusId = void 0;
const seat_1 = __importDefault(require("../models/seat"));
const bus_1 = __importDefault(require("../models/bus"));
const trip_1 = __importDefault(require("../models/trip"));
const reservation_1 = __importDefault(require("../models/reservation"));
const getSeatsByBusId = async (req, res) => {
    try {
        const bus = await bus_1.default.findByPk(Number(req.params.busId));
        if (!bus) {
            return res.status(404).json({
                success: false,
                message: "Bus not found",
            });
        }
        const seats = await seat_1.default.findAll({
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
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};
exports.getSeatsByBusId = getSeatsByBusId;
const getSeatById = async (req, res) => {
    try {
        const seat = await seat_1.default.findByPk(Number(req.params.id));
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
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};
exports.getSeatById = getSeatById;
// };
const getSeatsByTripId = async (req, res) => {
    try {
        const tripId = Number(req.params.tripId);
        const trip = await trip_1.default.findByPk(tripId);
        if (!trip) {
            return res.status(404).json({
                success: false,
                message: "Trip not found",
            });
        }
        const seats = await seat_1.default.findAll({
            where: {
                busId: trip.busId,
            }
        });
        const reservations = await reservation_1.default.findAll({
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
                seatId: seats.id,
                seatNumber: seats.seatNumber,
                status,
            });
        }
        return res.status(200).json({
            success: true,
            seats: result,
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};
exports.getSeatsByTripId = getSeatsByTripId;
//# sourceMappingURL=seatController.js.map