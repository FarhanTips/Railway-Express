export type BookingStatus = "pending" | "paid" | "cancelled";

export interface BookingType {
    _id: string;
    userId: string;
    operatorId: string;
    trainId: string;
    trainName: string;
    trainNumber: string;
    from: string;
    to: string;
    departureTime: string;
    arrivalTime: string;
    seats: number;
    passengers: string[];
    pricePerSeat: number;
    totalAmount: number;
    status: BookingStatus;
    createdAt: string;
}

export interface NewBookingInput {
    trainId: string;
    operatorId: string;
    userId: string,
    seats: number;
    passengers: string[];
    totalAmount: number;
}
