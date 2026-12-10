import type { Request, Response } from "express";
import { createTrain, loadAllTrains } from "./train.service.ts";


const getAllTrains = async (req: Request, res: Response) => {
    const allTrains = await loadAllTrains();
    res.send(allTrains);
}

const addTrain = async (req: Request, res: Response) => {

    const result = await createTrain(req.body);

    res.status(201).send({ data: result, message: "Train added successfully" });
}

export { getAllTrains, addTrain };
