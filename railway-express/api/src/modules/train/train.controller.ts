import type { Request, Response } from "express";


const getAllTrains = async (req: Request, res: Response) => {
    res.send({data: "All Trains"})
}

export { getAllTrains };
