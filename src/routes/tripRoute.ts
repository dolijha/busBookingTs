import express from "express";

import {createTrip,searchTrips,getTripById,deleteTrip,getAllTrips} from "../controllers/tripController";

import { auth, isAdmin } from "../middlewares/authmiddleware";

const router = express.Router();

router.post("/createtrip", auth, isAdmin, createTrip);

router.get("/search", searchTrips);

router.get("/alltrip", getAllTrips);

router.get("/:id", getTripById);

router.delete("/delete/:id", auth, isAdmin, deleteTrip);



export default router;