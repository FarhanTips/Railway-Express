import { authFetch } from "../core/server";
import type { BookingType } from "../types/bookingType";

export const getBookingById = async (bookingId: string): Promise<BookingType> => {
  const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/booking/${bookingId}`;
  const res = await authFetch(api);
  return res;
};
