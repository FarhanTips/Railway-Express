import type { Request, Response } from "express";
import { createTrain, loadAllTrains, loadTrainById } from "./train.service.ts";


const getAllTrains = async (req: Request, res: Response) => {
    const allTrains = await loadAllTrains(req.query);
    res.send(allTrains);
}

const addTrain = async (req: Request, res: Response) => {

    const result = await createTrain(req.body);

    res.status(201).send({ data: result, message: "Train added successfully" });
}

const getTrainById = async (req: Request, res: Response) => {
    const allTrains = await loadTrainById(req.params.id as string);
    res.send(allTrains);
}

export { getAllTrains, addTrain, getTrainById };
