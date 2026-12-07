import { Router } from "express";
import { availabilityRouter } from "../modules/availability/availability.route.ts";
import { trainRouter } from "../modules/train/train.routes.ts";
import { paymentRouter } from "../modules/payment/payment.routes.ts";


const router = Router();

router.use("/availability", availabilityRouter);
router.use("/train", trainRouter);
router.use("/payment", paymentRouter);


export default router;
