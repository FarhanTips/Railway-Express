

import { authFetch } from "../core/server";

export const getAllTrains = async (query="") => {
  const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/train?${query}`;
  const res = await authFetch(api);
  return res;
}


export const getTrainById = async (trainId: string) => {
  const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/train/${trainId}`;
  const res = await authFetch(api);
  return res;
}


