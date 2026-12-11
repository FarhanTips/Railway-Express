import { Router } from "express";
import { addBooking, getBookingById } from "./booking.controller.ts";

export const bookingRouter = Router();

bookingRouter.post("/", addBooking);
bookingRouter.get("/:id", getBookingById);
