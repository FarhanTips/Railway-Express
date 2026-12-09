

import { authFetch } from "../core/server";

export const getAllUsers = async () => {
  const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/user`;
  const res = await authFetch(api);
  return res;
}
