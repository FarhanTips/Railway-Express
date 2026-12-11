import { getTrainById } from "@/lib/api-fetch/trains";
import { getSession } from "@/lib/core/server";
import { ArrowLeft, ArrowRight, Armchair, Clock, Ticket, TrainFront } from "lucide-react";
import Link from "next/link";
import BookingForm from "./_components/BookingForm";

interface TrainDetailsPageProps {
    params: Promise<{ id: string }>
};

const TrainDetailsPage = async ({ params }: TrainDetailsPageProps) => {
    const { id } = await params;

    const [train, session] = await Promise.all([
        getTrainById(id),
        getSession(),
    ]);

    return (
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
            <Link
                href="/browse-trains"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
            >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to all trains
            </Link>

            <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
                <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
                    <div className="bg-linear-to-br from-blue-600 to-blue-700 p-5 text-white sm:p-6">
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex min-w-0 items-center gap-3">
                                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
                                    <TrainFront className="size-5" aria-hidden="true" />
                                </span>

                                <div className="min-w-0">
                                    <h1 className="truncate text-xl font-bold tracking-tight sm:text-2xl">
                                        {train.trainName}
                                    </h1>
                                    <p className="mt-0.5 text-xs text-blue-100 sm:text-sm">
                                        Train {train.trainNumber}
                                    </p>
                                </div>
                            </div>

                            <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-700">
                                ৳{train.price}
                            </span>
                        </div>

                        <div className="mt-7 flex items-center gap-3">
                            <div className="min-w-0 flex-1">
                                <p className="text-[10px] font-semibold tracking-[0.18em] text-blue-100 uppercase">
                                    From
                                </p>
                                <p className="mt-1 truncate text-base font-semibold sm:text-lg">
                                    {train.from}
                                </p>
                                <p className="mt-1 flex items-center gap-1 text-xs text-blue-100">
                                    <Clock className="size-3.5" aria-hidden="true" />
                                    {train.departureTime}
                                </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-1 text-blue-200">
                                <span className="h-px w-6 bg-white/30 sm:w-10" aria-hidden="true" />
                                <ArrowRight className="size-4" aria-hidden="true" />
                            </div>

                            <div className="min-w-0 flex-1 text-right">
                                <p className="text-[10px] font-semibold tracking-[0.18em] text-blue-100 uppercase">
                                    To
                                </p>
                                <p className="mt-1 truncate text-base font-semibold sm:text-lg">
                                    {train.to}
                                </p>
                                <p className="mt-1 flex items-center justify-end gap-1 text-xs text-blue-100">
                                    <Clock className="size-3.5" aria-hidden="true" />
                                    {train.arrivalTime}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-px border-t bg-slate-100 sm:grid-cols-3">
                        <div className="flex items-center gap-3 bg-card p-4 sm:p-5">
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                                <Armchair className="size-4" aria-hidden="true" />
                            </span>
                            <div>
                                <p className="text-[10px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                                    Seats
                                </p>
                                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                                    {train.totalSeats}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 bg-card p-4 sm:p-5">
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                                <Ticket className="size-4" aria-hidden="true" />
                            </span>
                            <div>
                                <p className="text-[10px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                                    Price
                                </p>
                                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                                    ৳{train.price}
                                </p>
                            </div>
                        </div>

                        <div className="col-span-2 flex items-center gap-3 bg-card p-4 sm:col-span-1 sm:p-5">
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                                <TrainFront className="size-4" aria-hidden="true" />
                            </span>
                            <div>
                                <p className="text-[10px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                                    Train no.
                                </p>
                                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                                    {train.trainNumber}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <BookingForm
                    trainId={id}
                    operatorId={train.operatorId}
                    price={train.price}
                    totalSeats={train.totalSeats}
                    userId={session?.user.id ?? ""}
                    userRole={session?.user.userRole ?? ""}
                />
            </div>
        </div>
    );
};

export default TrainDetailsPage;