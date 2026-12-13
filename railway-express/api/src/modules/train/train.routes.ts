import { Router } from "express";
import { addTrain, getAllTrains, getTrainById } from "./train.controller.ts";
import { trains, type TrainType } from "./train.model.ts";

export const trainRouter = Router();

trainRouter.get("/", getAllTrains);
trainRouter.post("/", addTrain);


// To understand Aggregate Pipeline
trainRouter.get("/agg", async (req, res) => {
    const pipeline = [
        {
            $match: {to: "Rajshahi"}
        },
        {
            $project: { from: 1, to: 1}
        }
    ];
    const result = await trains.aggregate(pipeline).toArray();
    res.send(result);
})


// Normal query
trainRouter.get("/:id", getTrainById);


