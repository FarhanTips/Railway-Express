

import { ObjectId } from "mongodb";
import { db } from "../../config/db.ts";

export interface PaymentType {
    _id?: ObjectId;
    userId: string;
    bookingId: string;
    transactionId: string;
    amount: number;
    currency: "BDT";
    paymentMethod?: "bkash" | "nagad" | "card";
    paymentStatus: "pending" | "paid" | "failed" | "refunded";
    createdAt: string;
    updatedAt?: string;
}

export const payments = db.collection<PaymentType>("payments");

