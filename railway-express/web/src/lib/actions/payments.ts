
import { authMutate } from "../core/server";

export const initiatePayment = async (bookingId: string) => {

    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/payment/init`;
    const res = await authMutate(api, "POST", { bookingId });

    return res as { url: string; transactionId: string };
};
