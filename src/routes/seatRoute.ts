import express from "express";
import {getSeatsByBusId,getSeatById,getSeatsByTripId,} from "../controllers/seatController";

const router = express.Router();

router.get("/bus/:busId", getSeatsByBusId);

router.get("/:id", getSeatById);

router.get("/trip/:tripId", getSeatsByTripId);

export default router;