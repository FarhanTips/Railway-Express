
import { authMutate } from "../core/server";
import type { NewBookingInput } from "../types/bookingType";

export const createBooking = async (newBooking: NewBookingInput) => {

    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/booking`;
    const res = await authMutate(api, "POST", newBooking);

    return res as { data: { insertedId: string }; message: string };
};
