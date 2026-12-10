

import { authFetch } from "../core/server";

export const getAllTrains = async () => {
  const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/train`;
  const res = await authFetch(api);
  return res;
}
