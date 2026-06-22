import express from "express";

import {bookSeats,getMyBookings,cancelBooking} from "../controllers/reversationContoller";

import { auth } from "../middlewares/authmiddleware";

const router = express.Router();
router.post("/book", auth, bookSeats);
router.get("/myBookings", auth, getMyBookings);
router.patch("/:id/cancel", auth, cancelBooking);

export default router;