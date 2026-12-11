import { ObjectId } from "mongodb";
import { bookings, type BookingType } from "./booking.model.ts";
import { trains } from "../train/train.model.ts";
import { users } from "../user/user.model.ts";

export class BookingError extends Error {
    status: number;

    constructor(status: number, message: string) {
        super(message);
        this.name = "BookingError";
        this.status = status;
    }
}

export interface CreateBookingInput {
    userId?: string;
    trainId?: string;
    operatorId?: string;
    seats?: number;
    passengers?: string[];
}

const createBooking = async (input: CreateBookingInput) => {
    const { userId, trainId } = input;

    if (!userId || !ObjectId.isValid(userId)) {
        throw new BookingError(400, "A valid passenger id is required");
    }

    if (!trainId || !ObjectId.isValid(trainId)) {
        throw new BookingError(400, "A valid train id is required");
    }

    const user = await users.findOne({ _id: new ObjectId(userId) });

    if (!user) {
        throw new BookingError(404, "Passenger not found");
    }

    if (user.userRole !== "passenger") {
        throw new BookingError(403, "Only passenger accounts can book tickets");
    }

    const train = await trains.findOne({ _id: new ObjectId(trainId) });

    if (!train) {
        throw new BookingError(404, "Train not found");
    }

    const seats = Number(input.seats);

    if (!Number.isInteger(seats) || seats < 1) {
        throw new BookingError(400, "Seat count must be a positive whole number");
    }

    if (seats > train.totalSeats) {
        throw new BookingError(400, `Only ${train.totalSeats} seats are available on this train`);
    }

    const passengers = (input.passengers ?? [])
        .map((passenger) => String(passenger).trim())
        .filter(Boolean);

    if (passengers.length !== seats) {
        throw new BookingError(400, "Passenger names must match the number of seats");
    }

    const booking: BookingType = {
        userId,
        operatorId: train.operatorId,
        trainId,
        trainName: train.trainName,
        trainNumber: train.trainNumber,
        from: train.from,
        to: train.to,
        departureTime: train.departureTime,
        arrivalTime: train.arrivalTime,
        seats,
        passengers,
        pricePerSeat: train.price,
        totalAmount: train.price * seats,
        status: "pending",
        createdAt: new Date().toISOString(),
    };

    const result = await bookings.insertOne(booking);
    return result;
};

const loadBookingById = async (bookingId: string) => {
    if (!ObjectId.isValid(bookingId)) {
        return null;
    }

    const result = await bookings.findOne({ _id: new ObjectId(bookingId) });
    return result;
};

export { createBooking, loadBookingById };
