"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { createBooking } from "@/lib/actions/bookings";
import { ArrowRight, Loader2, Minus, Plus, Ticket, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SyntheticEvent, useState } from "react";

const inputClassName =
    "h-11 rounded-xl border-slate-200 bg-slate-50/60 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-blue-500 focus-visible:ring-blue-500/20";

export default function BookingForm({
    trainId,
    operatorId,
    price,
    totalSeats,
    userId,
    userRole,
}: {
    trainId: string;
    operatorId: string;
    price: number;
    totalSeats: number;
    userId: string;
    userRole: string;
}) {
    const maxSeats = Math.max(totalSeats, 1);
    const router = useRouter();
    const [seats, setSeats] = useState(1);
    const [passengers, setPassengers] = useState<string[]>([""]);
    const [loading, setLoading] = useState(false);

    const canBook = Boolean(userId) && userRole === "passenger";

    const changeSeats = (next: number) => {
        const value = Math.min(Math.max(next, 1), maxSeats);
        setSeats(value);

        setPassengers((current) => {
            if (value <= current.length) {
                return current.slice(0, value);
            }
            return [...current, ...Array(value - current.length).fill("")];
        });
    };

    const updatePassenger = (index: number, name: string) => {
        setPassengers((current) =>
            current.map((passenger, passengerIndex) =>
                passengerIndex === index ? name : passenger
            )
        );
    };

    const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!canBook) {
            toast.add({
                type: "error",
                description: "Only Passenger can book!",
                priority: "high",
            });
            return;
        }

        const passengerNames = passengers.map((passenger) => passenger.trim());

        if (passengerNames.some((passenger) => !passenger)) {
            toast.add({
                type: "warning",
                description: "Please enter a name for every passenger.",
            });
            return;
        }

        setLoading(true);

        let bookingId: string | undefined;

        try {
            const result = await createBooking({
                trainId,
                operatorId,
                userId,
                seats,
                passengers: passengerNames,
                totalAmount: price * seats,
            });

            bookingId = result?.data?.insertedId;
        } catch {
            toast.add({
                type: "error",
                description: "Could not create the booking. Please try again.",
                priority: "high",
            });
            setLoading(false);
            return;
        }

        if (!bookingId) {
            toast.add({
                type: "error",
                description: "Booking was saved without an id. Please try again.",
                priority: "high",
            });
            setLoading(false);
            return;
        }

        toast.add({
            type: "success",
            description: "Continue to payment.",
        });

        router.push(`/payment/${bookingId}`);
    };

    return (
        <div className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6 lg:sticky lg:top-6">
            <div className="mb-5 flex items-center gap-3 border-b pb-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                    <Ticket className="size-5" aria-hidden="true" />
                </span>
                <div>
                    <h2 className="text-base font-semibold text-slate-900">Book your seats</h2>
                    <p className="text-xs text-slate-500">Up to {maxSeats} passengers per booking.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <Field>
                    <FieldLabel className="text-sm font-medium text-slate-700">
                        Number of seats
                    </FieldLabel>

                    <div className="flex items-center gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            size="icon-lg"
                            onClick={() => changeSeats(seats - 1)}
                            disabled={seats <= 1}
                            aria-label="Remove a seat"
                            className="size-11 cursor-pointer rounded-xl border-slate-200 text-slate-600"
                        >
                            <Minus className="size-4" aria-hidden="true" />
                        </Button>

                        <div
                            aria-live="polite"
                            className="flex h-11 flex-1 items-center justify-center rounded-xl border border-slate-200 bg-slate-50/60 text-sm font-semibold text-slate-900"
                        >
                            {seats} {seats === 1 ? "seat" : "seats"}
                        </div>

                        <Button
                            type="button"
                            variant="outline"
                            size="icon-lg"
                            onClick={() => changeSeats(seats + 1)}
                            disabled={seats >= maxSeats}
                            aria-label="Add a seat"
                            className="size-11 cursor-pointer rounded-xl border-slate-200 text-slate-600"
                        >
                            <Plus className="size-4" aria-hidden="true" />
                        </Button>
                    </div>

                    <p className="text-xs text-slate-500">{maxSeats} seats available on this train.</p>
                </Field>

                <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-slate-500 uppercase">
                        <Users className="size-3.5" aria-hidden="true" />
                        Passenger names
                    </div>

                    {passengers.map((passenger, index) => (
                        <Field key={index}>
                            <FieldLabel
                                htmlFor={`passenger-${index}`}
                                className="text-xs font-medium text-slate-600"
                            >
                                Passenger {index + 1}
                            </FieldLabel>
                            <Input
                                id={`passenger-${index}`}
                                name={`passenger-${index + 1}`}
                                type="text"
                                value={passenger}
                                onChange={(e) => updatePassenger(index, e.target.value)}
                                placeholder="Full name"
                                required
                                className={inputClassName}
                            />
                        </Field>
                    ))}
                </div>

                <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-100">
                    <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="text-slate-500">
                            ৳{price} × {seats} {seats === 1 ? "seat" : "seats"}
                        </span>
                        <span className="font-semibold text-slate-900">
                            ৳{(price * seats).toLocaleString()}
                        </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">Total payable amount</p>
                </div>

                {!canBook && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-800">
                        {userId ? (
                            "Only passenger accounts can book tickets."
                        ) : (
                            <>
                                Please{" "}
                                <Link href="/sign-in" className="font-semibold underline">
                                    sign in
                                </Link>{" "}
                                as a passenger to book these seats.
                            </>
                        )}
                    </div>
                )}

                <Button
                    type="submit"
                    disabled={loading}
                    className="h-11 w-full cursor-pointer gap-2 rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition-colors hover:bg-blue-700 disabled:cursor-not-allowed"
                >
                    {loading ? (
                        <>
                            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                            Booking...
                        </>
                    ) : (
                        <>
                            Book Now!
                            <ArrowRight className="size-4" aria-hidden="true" />
                        </>
                    )}
                </Button>
            </form>
        </div>
    );
}
