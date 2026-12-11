import type { Request, Response } from "express";
import { BookingError, createBooking, loadBookingById } from "./booking.service.ts";

const addBooking = async (req: Request, res: Response) => {
    try {
        const result = await createBooking(req.body);

        res.status(201).send({
            data: { insertedId: result.insertedId.toString() },
            // bookingId = result?.data?.insertedId;
            message: "Booking created successfully",
        });
    } catch (error) {
        if (error instanceof BookingError) {
            res.status(error.status).send({ message: error.message });
            return;
        }

        console.error("Failed to create booking", error);
        res.status(500).send({ message: "Could not create booking" });
    }
};

const getBookingById = async (req: Request, res: Response) => {
    const booking = await loadBookingById(req.params.id as string);

    if (!booking) {
        res.status(404).send({ message: "Booking not found" });
        return;
    }

    res.send(booking);
};

export { addBooking, getBookingById };
