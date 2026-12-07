import type { Request, Response } from "express";
import { loadAllPayments } from "./payment.service.ts";


const getAllPayments = async (req: Request, res: Response) => {
    const allPayments = await loadAllPayments();
    res.send({data: allPayments});
}

export default getAllPayments;
