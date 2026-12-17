

import { getAllTrains } from "@/lib/api-fetch/trains";
import { TrainType } from "@/lib/types/trainType";
import { Armchair, ArrowRight, Clock, TrainFront } from "lucide-react";
import Link from "next/link";
import { Pagination, PaginationContent, PaginationItem } from "@/components/ui/pagination"


interface BrowseTrainsPageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

interface GetAllTrainsProps {
    allTrains: TrainType[];
    totalPages: number
}

const BrowseTrainsPage = async ({ searchParams }: BrowseTrainsPageProps) => {

    const queryObject = await searchParams;
    // console.log("deko",queryObject.toString());
    const params = new URLSearchParams(queryObject as Record<string, string>);
    const currentPage = Number(params.get("page")) || 1;
    console.log("current page", currentPage);

    params.set("items", "10");

    const query = params.toString();
    console.log("page query", query);

    const { allTrains, totalPages }: GetAllTrainsProps = await getAllTrains(query);

    console.log("browse-trains", allTrains);
    return (
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-blue-700 uppercase ring-1 ring-blue-100">
                        <span className="size-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                        Browse trains
                    </span>

                    <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Find your next train
                    </h1>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                        Explore all available trains, routes and ticket prices.
                    </p>
                </div>

                <span className="w-fit rounded-full border bg-card px-3 py-1.5 text-sm font-medium text-slate-600">
                    {allTrains.length} {allTrains.length === 1 ? "train" : "trains"}
                </span>
            </div>

            {allTrains.length === 0 ? (
                <div className="rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
                    <TrainFront className="mx-auto size-10 text-slate-300" aria-hidden="true" />
                    <h2 className="mt-4 text-base font-semibold text-slate-900">
                        No trains available
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        New trains will appear here once an operator adds them.
                    </p>
                </div>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {allTrains.map((train, index) => (
                        <article
                            key={train.id ?? `${train.trainNumber}-${index}`}
                            className="flex flex-col rounded-2xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div className="flex min-w-0 items-center gap-3">
                                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                                        <TrainFront className="size-5" aria-hidden="true" />
                                    </span>

                                    <div className="min-w-0">
                                        <h2 className="truncate text-base font-semibold text-slate-900">
                                            {train.trainName}
                                        </h2>
                                        <p className="text-xs text-slate-500">
                                            Train {train.trainNumber}
                                        </p>
                                    </div>
                                </div>

                                <span className="shrink-0 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                                    ৳{train.price}
                                </span>
                            </div>

                            <div className="mt-5 flex items-center gap-3">
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-semibold text-slate-900">
                                        {train.from}
                                    </p>
                                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                                        <Clock className="size-3.5" aria-hidden="true" />
                                        {train.departureTime}
                                    </p>
                                </div>

                                <div className="flex shrink-0 items-center gap-1 text-slate-400">
                                    <span className="h-px w-6 bg-slate-200 sm:w-8" aria-hidden="true" />
                                    <ArrowRight className="size-4" aria-hidden="true" />
                                </div>

                                <div className="min-w-0 flex-1 text-right">
                                    <p className="truncate text-sm font-semibold text-slate-900">
                                        {train.to}
                                    </p>
                                    <p className="mt-1 flex items-center justify-end gap-1 text-xs text-slate-500">
                                        <Clock className="size-3.5" aria-hidden="true" />
                                        {train.arrivalTime}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 flex items-center justify-between border-t pt-4">
                                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                                    <Armchair className="size-3.5" aria-hidden="true" />
                                    {train.totalSeats} seats
                                </span>
                                <Link
                                    href={`/browse-trains/${train.id ?? train._id}`}
                                    className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
                                >
                                    View details
                                    <ArrowRight className="size-4" aria-hidden="true" />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            )}

            <Pagination>
                <PaginationContent>
                    <PaginationItem>
                        <Link
                            href={`/browse-trains?page=${currentPage > 1 ? currentPage - 1 : currentPage}`}
                            className="px-3 py-2 rounded-md"
                        >
                            {"≺ Previous"}
                        </Link>
                    </PaginationItem>

                    {
                        Array.from({ length: totalPages }, (_, i) => i + 1).map((elem: number, idx: number) =>
                            <PaginationItem key={idx}>
                                <Link href={`browse-trains?page=${elem}`}
                                    className=
                                    {`px-3 py-2 rounded-md mx-0.5 hover:bg-gray-100 hover:text-black ${currentPage === elem ? "bg-blue-500 text-white" : ""}`}>
                                    {elem}
                                </Link>
                            </PaginationItem>

                        )
                    }

                    <PaginationItem>
                        <Link
                            href={`/browse-trains?page=${currentPage < totalPages ? currentPage + 1 : currentPage}`}
                            className="px-3 py-2 rounded-md"
                        >
                            {"Next ≻"}
                        </Link>
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
        </div>
    );
};

export default BrowseTrainsPage;
