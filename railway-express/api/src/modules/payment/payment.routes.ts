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

paymentRouter.post("/success", (req, res) => {
    console.log("success on server body", req.body);
    res.redirect(`${process.env.FRONTEND_URL}/payment/success`);
});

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
    const transactionId = new ObjectId().toHexString();

    const data = {
        total_amount: booking.totalAmount,
        currency: 'BDT',
        tran_id: transactionId, // unique tran_id for each api call
        success_url: `${process.env.BACKEND_URL}/api/v1/payment/success`,
        fail_url: `${process.env.FRONTEND_URL}/failed`,
        cancel_url: `${process.env.FRONTEND_URL}/cancel`,
        ipn_url: `${process.env.FRONTEND_URL}/ipn`,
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


    const sslcz = new SSLCommerzPayment(
        process.env.SSL_STORE_ID, 
        process.env.SSL_STORE_PASS, 
        process.env.SSL_STORE_IS_LIVE === "true");

    sslcz.init(data).then(apiResponse => {
        let GatewayPageURL = apiResponse.GatewayPageURL
        res.send({url: GatewayPageURL})
        console.log('Redirecting to: ', GatewayPageURL)
    });

});
