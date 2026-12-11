import { ObjectId } from "mongodb";
import { db } from "../../config/db.ts";

export interface BookingType {
  _id?: ObjectId;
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
  status: "pending" | "paid" | "cancelled";
  createdAt: string;
}



export const bookings = db.collection<BookingType>("bookings");
