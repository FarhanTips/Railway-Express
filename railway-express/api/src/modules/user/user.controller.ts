

import type { Request, Response } from "express";
import { loadAllUsers } from "./user.service.ts";


const getAllUsers = async (req: Request, res: Response) => {
    const allPayments = await loadAllUsers();
    res.send({data: allPayments});
}

export default getAllUsers;

