"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTrip = exports.getTripById = exports.getAllTrips = exports.searchTrips = exports.createTrip = void 0;
const trip_1 = __importDefault(require("../models/trip"));
const bus_1 = __importDefault(require("../models/bus"));
// Create Trip
const createTrip = async (req, res) => {
    try {
        const { busId, journeyDate, departureTime } = req.body;
        if (!busId || !journeyDate || !departureTime) {
            return res.status(400).json({
                success: false,
                message: "alll fields are required",
            });
        }
        const bus = await bus_1.default.findByPk(busId);
        if (!bus) {
            return res.status(404).json({
                success: false,
                message: "Bus does not exist with this busId",
            });
        }
        const trip = await trip_1.default.create({
            busId,
            journeyDate,
            departureTime,
        });
        return res.status(201).json({
            success: true,
            message: "Trip created successfully",
            trip,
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
exports.createTrip = createTrip;
// Search Trips
const searchTrips = async (req, res) => {
    try {
        const { source, destination, date } = req.query;
        if (!source || !destination || !date) {
            return res.status(400).json({
                success: false,
                message: "source, destination and date are required",
            });
        }
        const trips = await trip_1.default.findAll({
            where: {
                journeyDate: date,
            },
            include: [
                {
                    model: bus_1.default,
                    where: { source, destination },
                },
            ],
        });
        if (trips.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No buses available for this route and date",
            });
        }
        return res.status(200).json({
            success: true,
            count: trips.length,
            trips,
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
exports.searchTrips = searchTrips;
// Get All Trips
const getAllTrips = async (req, res) => {
    try {
        const trips = await trip_1.default.findAll({
            include: bus_1.default,
        });
        return res.status(200).json({
            success: true,
            count: trips.length,
            trips,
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
exports.getAllTrips = getAllTrips;
// Get Trip By ID
const getTripById = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const trip = await trip_1.default.findByPk(id, {
            include: bus_1.default,
        });
        if (!trip) {
            return res.status(404).json({
                success: false,
                message: "Trip not found",
            });
        }
        return res.status(200).json({
            success: true,
            trip,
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
exports.getTripById = getTripById;
// Delete Trip
const deleteTrip = async (req, res) => {
    try {
        const trip = await trip_1.default.findByPk(Number(req.params.id));
        if (!trip) {
            return res.status(404).json({
                success: false,
                message: "Trip not found",
            });
        }
        await trip.destroy();
        return res.status(200).json({
            success: true,
            message: "Trip deleted successfully",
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
exports.deleteTrip = deleteTrip;
//# sourceMappingURL=tripController.js.map