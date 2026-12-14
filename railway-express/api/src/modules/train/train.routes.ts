import { Router } from "express";
import { addTrain, getAllTrains, getTrainById } from "./train.controller.ts";
import { trains, type TrainType } from "./train.model.ts";

export const trainRouter = Router();

trainRouter.get("/", getAllTrains);
trainRouter.post("/", addTrain);


// To understand Aggregate Pipeline
trainRouter.get("/agg", async (req, res) => {
    // const pipeline = [
    //     {
    //         $match: {to: "Rajshahi"}
    //     },
    //     {
    //         $project: { from: 1, to: 1, price:1}
    //     },
    //     {
    //         $sort: {price: -1}
    //     },
    //     {
    //         $limit: 5
    //     },
    //     {
    //         $skip: 1
    //     }
    // ];

    // const pipeline = [
    //     {
    //         $group: {
    //             _id: "$to", // মানে একই destination-এর documents একসাথে group করো।
    //             totalTrain: {$sum: 1},
    //             totalSeats: {$sum: "$totalSeats"}
    //         }
    //     }
    // ];

    // const pipeline = [
    //     {
    //         $addFields: {
    //             operatorObjectId: { $toObjectId: "$operatorId"}
    //         }
    //     },
    //     {
    //         $lookup: {
    //             from: "user",
    //             localField: "operatorObjectId",
    //             foreignField: "_id",
    //             as: "operatorInfo"
    //         }
    //     },
    //     {
    //         $limit: 5
    //     }
    // ]


    const pipeline = [
        {
            $addFields: {
                operatorObjectId: { $toObjectId: "$operatorId" }
            }
        },
        {
            $lookup: {
                from: "user",
                localField: "operatorObjectId",
                foreignField: "_id",
                as: "operatorInfo"
            }
        },
        {
            $unwind: "$operatorInfo"
        },
        {
            $project: {
                trainName: 1,
                trainNumber: 1,
                from: 1,
                to: 1,
                departureTime: 1,
                arrivalTime: 1,
                price: 1,
                totalSeats: 1,
                operatorId: 1,
                operatorObjectId: 1,
                operatorName: "$operatorInfo.name",
                operatorEmail: "$operatorInfo.email"
            }
        }
    ]
    const result = await trains.aggregate(pipeline).toArray();
    res.send(result);
})


// Normal query
trainRouter.get("/:id", getTrainById);


