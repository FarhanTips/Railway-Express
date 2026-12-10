import { Router } from "express";
import { addTrain, getAllTrains } from "./train.controller.ts";


export const trainRouter = Router();

trainRouter.get("/", getAllTrains);
trainRouter.post("/", addTrain);
