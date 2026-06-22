import { Request, Response } from "express";
import Trip from "../models/trip";
import Bus from "../models/bus";


// Create Trip
export const createTrip = async (req: Request,res: Response) => {
  try {
    const { busId, journeyDate, departureTime } = req.body;
  if (!busId || !journeyDate || !departureTime) {
      return res.status(400).json({
        success: false,
        message: "alll fields are required",
      });
    }
const bus = await Bus.findByPk(busId);
if (!bus) {
      return res.status(404).json({
        success: false,
        message: "Bus does not exist with this busId",
      });
    }
const trip = await Trip.create({
      busId,
      journeyDate,
      departureTime,
    });
return res.status(201).json({
      success: true,
      message: "Trip created successfully",
      trip,
    });
  } catch (error) {
    console.error(error);
return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Search Trips
export const searchTrips = async (req: Request,res: Response) => {
  try {
    const { source, destination, date } = req.query;

    if (!source || !destination || !date) {
      return res.status(400).json({
        success: false,
        message: "source, destination and date are required",
      });
    }
const trips = await Trip.findAll({
  where: {
        journeyDate: date,
      },
      include: [
        {
          model: Bus,
          where: {source,destination},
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
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Get All Trips
export const getAllTrips = async (req: Request,res: Response) => {
  try {
    const trips = await Trip.findAll({
      include: Bus,
    });

    return res.status(200).json({
      success: true,
      count: trips.length,
      trips,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Get Trip By ID
export const getTripById = async (req: Request,res: Response) => {
  try {
    const id=Number(req.params.id);
    const trip = await Trip.findByPk(id, {
      include: Bus,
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
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Delete Trip
export const deleteTrip = async (req: Request,res: Response) => {
  try {
    const trip: any = await Trip.findByPk(Number(req.params.id));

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
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};