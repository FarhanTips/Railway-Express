import { Router } from "express";
import getAllPayments from "./payment.controller.ts";


export const paymentRouter = Router();

paymentRouter.get("/", getAllPayments);
