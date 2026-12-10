"use server";

import { authMutate } from "../core/server";


export const addTrain = async (newTrain: Record<string, string | number>) => {
    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/train`;
    const res = await authMutate(api, "POST", newTrain);
    return res;
};
