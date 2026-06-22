"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteBus = exports.updateBus = exports.getBusById = exports.getAllBuses = exports.createBus = void 0;
const bus_1 = __importDefault(require("../models/bus"));
const seat_1 = __importDefault(require("../models/seat"));
const createBus = async (req, res) => {
    try {
        const { busName, busNumber, source, destination, totalSeats } = req.body;
        if (!busName || !busNumber || !source || !destination || !totalSeats) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }
        const busExist = await bus_1.default.findOne({ where: { busNumber }, });
        if (busExist) {
            return res.status(400).json({
                success: false,
                message: "Bus already exists with this bus number",
            });
        }
        const bus = await bus_1.default.create({
            busName,
            busNumber,
            source,
            destination,
            totalSeats,
        });
        for (let i = 1; i <= totalSeats; i++) {
            await seat_1.default.create({
                busId: Number(bus.get("id")),
                seatNumber: i,
            });
        }
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
exports.createBus = createBus;
const getAllBuses = async (req, res) => {
    try {
        const buses = await bus_1.default.findAll();
        return res.status(200).json({
            success: true,
            message: `total buses are ${buses.length}`,
            buses,
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
exports.getAllBuses = getAllBuses;
const getBusById = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const bus = await bus_1.default.findByPk(id);
        if (!bus) {
            return res.status(404).json({
                success: false,
                message: "Bus not found",
            });
        }
        return res.status(200).json({
            success: true,
            bus,
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
exports.getBusById = getBusById;
const updateBus = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const bus = await bus_1.default.findByPk(id);
        if (!bus) {
            return res.status(404).json({
                success: false,
                message: "Bus not found",
            });
        }
        if (req.body.busNumber) {
            const existingBus = await bus_1.default.findOne({
                where: {
                    busNumber: req.body.busNumber,
                },
            });
            if (existingBus && existingBus.get("id") !== bus.get("id")) {
                return res.status(400).json({
                    success: false,
                    message: "Bus number already exists",
                });
            }
        }
        await bus.update(req.body);
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
exports.updateBus = updateBus;
const deleteBus = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const bus = await bus_1.default.findByPk(id);
        if (!bus) {
            return res.status(404).json({
                success: false,
                message: "Bus not found",
            });
        }
        await bus.destroy();
        return res.status(200).json({
            success: true,
            message: "Bus deleted successfully",
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
exports.deleteBus = deleteBus;
//# sourceMappingURL=busContoller.js.map