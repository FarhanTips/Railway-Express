import { Router } from "express";
import { addTrain, getAllTrains, getTrainById } from "./train.controller.ts";


export const trainRouter = Router();

trainRouter.get("/", getAllTrains);
trainRouter.post("/", addTrain);
trainRouter.get("/:id", getTrainById);
