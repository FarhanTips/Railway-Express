"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { addTrain } from "@/lib/actions/trains";
import { ArrowRight, Loader2, TrainFront } from "lucide-react";
import { SyntheticEvent, useState } from "react";

const inputClassName =
    "h-11 rounded-xl border-slate-200 bg-slate-50/60 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-blue-500 focus-visible:ring-blue-500/20";

export default function AddTrainForm({ operatorId }: { operatorId: string }) {
    const [loading, setLoading] = useState(false);

    const handleAddTrain = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        const form = e.currentTarget;
        const formData = new FormData(form);
        const newTrain: Record<string, string | number> = {};

        formData.forEach((value, key) => {
            newTrain[key] = value.toString();
        });
        newTrain.operatorId = operatorId;
        newTrain.price = Number(newTrain.price);
        newTrain.totalSeats = Number(newTrain.totalSeats);
        setLoading(true);

        try {
            await addTrain(newTrain);

            toast.add({
                type: "success",
                description: "Train added successfully!",
            });

            form.reset();
        } catch {
            toast.add({
                type: "error",
                description: "Could not add train. Please try again.",
                priority: "high",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3 border-b pb-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                    <TrainFront className="size-5" aria-hidden="true" />
                </span>
                <div>
                    <h2 className="text-base font-semibold text-slate-900">Train information</h2>
                    <p className="text-xs text-slate-500">All fields are required.</p>
                </div>
            </div>

            <form onSubmit={handleAddTrain}>
                <FieldGroup className="gap-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <Field>
                            <FieldLabel htmlFor="trainName" className="text-sm font-medium text-slate-700">
                                Train name
                            </FieldLabel>
                            <Input
                                id="trainName"
                                name="trainName"
                                type="text"
                                placeholder="e.g. Subarna Express"
                                required
                                className={inputClassName}
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="trainNumber" className="text-sm font-medium text-slate-700">
                                Train number
                            </FieldLabel>
                            <Input
                                id="trainNumber"
                                name="trainNumber"
                                type="text"
                                placeholder="e.g. 701"
                                required
                                className={inputClassName}
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="from" className="text-sm font-medium text-slate-700">
                                From station
                            </FieldLabel>
                            <Input
                                id="from"
                                name="from"
                                type="text"
                                placeholder="e.g. Dhaka"
                                required
                                className={inputClassName}
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="to" className="text-sm font-medium text-slate-700">
                                To station
                            </FieldLabel>
                            <Input
                                id="to"
                                name="to"
                                type="text"
                                placeholder="e.g. Chattogram"
                                required
                                className={inputClassName}
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="departureTime" className="text-sm font-medium text-slate-700">
                                Departure time
                            </FieldLabel>
                            <Input
                                id="departureTime"
                                name="departureTime"
                                type="time"
                                required
                                className={inputClassName}
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="arrivalTime" className="text-sm font-medium text-slate-700">
                                Arrival time
                            </FieldLabel>
                            <Input
                                id="arrivalTime"
                                name="arrivalTime"
                                type="time"
                                required
                                className={inputClassName}
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="price" className="text-sm font-medium text-slate-700">
                                Ticket price (BDT)
                            </FieldLabel>
                            <Input
                                id="price"
                                name="price"
                                type="number"
                                min={0}
                                step={1}
                                placeholder="e.g. 500"
                                required
                                className={inputClassName}
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="totalSeats" className="text-sm font-medium text-slate-700">
                                Total seats
                            </FieldLabel>
                            <Input
                                id="totalSeats"
                                name="totalSeats"
                                type="number"
                                min={1}
                                step={1}
                                placeholder="e.g. 120"
                                required
                                className={inputClassName}
                            />
                        </Field>
                    </div>

                    <Field className="border-t pt-5">
                        <Button
                            type="submit"
                            disabled={loading}
                            className="h-11 w-full cursor-pointer gap-2 rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition-colors hover:bg-blue-700 disabled:cursor-not-allowed sm:w-auto sm:px-6"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                                    Adding train...
                                </>
                            ) : (
                                <>
                                    Add train
                                    <ArrowRight className="size-4" aria-hidden="true" />
                                </>
                            )}
                        </Button>
                    </Field>
                </FieldGroup>
            </form>
        </div>
    );
}
