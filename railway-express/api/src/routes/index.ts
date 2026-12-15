import { Router } from "express";
import { availabilityRouter } from "../modules/availability/availability.route.ts";
import { bookingRouter } from "../modules/booking/booking.routes.ts";
import { trainRouter } from "../modules/train/train.routes.ts";
import { paymentRouter } from "../modules/payment/payment.routes.ts";
import { userRouter } from "../modules/user/user.routes.ts";
import { chatRouter } from "../modules/chat/chat.routes.ts";


const router = Router();

router.use("/availability", availabilityRouter);
router.use("/booking", bookingRouter);
router.use("/train", trainRouter);
router.use("/payment", paymentRouter);
router.use("/user", userRouter);
router.use("/chat", chatRouter);


export default router;
