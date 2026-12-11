import { Router } from "express";
import SSLCommerzPayment from 'sslcommerz-lts';
import { ObjectId } from "mongodb";
import 'dotenv/config';
import getAllPayments from "./payment.controller.ts";
import { createPayment } from "./payment.service.ts";
import { loadBookingById } from "../booking/booking.service.ts";
import { users } from "../user/user.model.ts";

export const paymentRouter = Router();

paymentRouter.get("/", getAllPayments);

paymentRouter.post("/init", async (req, res) => {
    const bookingId = req.body?.bookingId as string | undefined;

    if (!bookingId) {
        res.status(400).send({ message: "bookingId is required" });
        return;
    }

    const booking = await loadBookingById(bookingId);

    if (!booking) {
        res.status(404).send({ message: "Booking not found" });
        return;
    }

    if (booking.status === "paid") {
        res.status(400).send({ message: "This booking is already paid" });
        return;
    }

    const user = await users.findOne({ _id: new ObjectId(booking.userId) });
    const webUrl = process.env.WEB_URL ?? "http://localhost:3000";
    const apiUrl = process.env.API_URL ?? "http://localhost:5000";
    const transactionId = new ObjectId().toHexString();

    const data = {
        total_amount: booking.totalAmount,
        currency: 'BDT',
        tran_id: transactionId, // unique tran_id for each api call
        success_url: `${webUrl}/payment/${bookingId}?status=success`,
        fail_url: `${webUrl}/payment/${bookingId}?status=fail`,
        cancel_url: `${webUrl}/payment/${bookingId}?status=cancel`,
        ipn_url: `${apiUrl}/api/v1/payment/ipn`,
        shipping_method: 'Courier',
        product_name: `${booking.trainName} ticket`,
        product_category: 'Train ticket',
        product_profile: 'general',
        cus_name: user?.name ?? 'Railway Passenger',
        cus_email: user?.email ?? 'passenger@example.com',
        cus_add1: 'Dhaka',
        cus_add2: 'Dhaka',
        cus_city: 'Dhaka',
        cus_state: 'Dhaka',
        cus_postcode: '1000',
        cus_country: 'Bangladesh',
        cus_phone: '01711111111',
        cus_fax: '01711111111',
        ship_name: user?.name ?? 'Railway Passenger',
        ship_add1: 'Dhaka',
        ship_add2: 'Dhaka',
        ship_city: 'Dhaka',
        ship_state: 'Dhaka',
        ship_postcode: 1000,
        ship_country: 'Bangladesh',
    };

    try {
        const sslcz = new SSLCommerzPayment(process.env.SSL_STORE_ID, process.env.SSL_STORE_PASS, process.env.SSL_STORE_IS_LIVE === "true");
        const apiResponse = await sslcz.init(data);

        if (!apiResponse?.GatewayPageURL) {
            res.status(502).send({ message: "Payment gateway did not return a URL" });
            return;
        }

        await createPayment({
            userId: booking.userId,
            bookingId,
            transactionId,
            amount: booking.totalAmount,
            currency: "BDT",
            paymentStatus: "pending",
            createdAt: new Date().toISOString(),
        });

        res.send({ url: apiResponse.GatewayPageURL, transactionId });
    } catch (error) {
        console.error("Payment init failed", error);
        res.status(500).send({ message: "Could not start payment" });
    }
});
