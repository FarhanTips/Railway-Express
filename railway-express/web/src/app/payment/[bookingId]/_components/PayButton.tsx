"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { initiatePayment } from "@/lib/actions/payments";
import { CreditCard, Loader2 } from "lucide-react";
import { useState } from "react";

export default function PayButton({
    bookingId,
    amount,
}: {
    bookingId: string;
    amount: number;
}) {
    const [loading, setLoading] = useState(false);

    const handlePay = async () => {
        setLoading(true);

        try {
            const result = await initiatePayment(bookingId);

            if (!result?.url) {
                toast.add({
                    type: "error",
                    description: "Could not start the payment. Please try again.",
                    priority: "high",
                });
                setLoading(false);
                return;
            }

            window.location.assign(result.url);
        } catch {
            toast.add({
                type: "error",
                description: "Could not start the payment. Please try again.",
                priority: "high",
            });
            setLoading(false);
        }
    };

    return (
        <Button
            onClick={handlePay}
            disabled={loading}
            className="h-11 w-full cursor-pointer gap-2 rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition-colors hover:bg-blue-700 disabled:cursor-not-allowed"
        >
            {loading ? (
                <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Redirecting to payment...
                </>
            ) : (
                <>
                    <CreditCard className="size-4" aria-hidden="true" />
                    Pay ৳{amount.toLocaleString()}
                </>
            )}
        </Button>
    );
}
