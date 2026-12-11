import { getBookingById } from "@/lib/api-fetch/bookings";
import { requireRole } from "@/lib/core/server";
import { BookingType } from "@/lib/types/bookingType";
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    Clock,
    CreditCard,
    ShieldCheck,
    Ticket,
    TrainFront,
    Users,
    XCircle,
} from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import PayButton from "./_components/PayButton";

interface PaymentPageProps {
    params: Promise<{ bookingId: string }>;
}

const statusStyles: Record<BookingType["status"], string> = {
    pending: "bg-amber-50 text-amber-700 ring-amber-100",
    paid: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    cancelled: "bg-red-50 text-red-700 ring-red-100",
};

const PaymentPage = async ({ params }: PaymentPageProps) => {
    const { bookingId } = await params;


    const session = await requireRole("passenger");
    const booking: BookingType = await getBookingById(bookingId);

    if (booking.userId !== session.user.id) {
        redirect("/unauthorized");
    }


    return (
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
            <Link
                href="/browse-trains"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
            >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to all trains
            </Link>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-blue-700 uppercase ring-1 ring-blue-100">
                        <span className="size-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                        Checkout
                    </span>

                    <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Complete your payment
                    </h1>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                        Review your booking, then continue to the secure payment gateway.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border bg-card px-3 py-1.5 text-xs font-medium text-slate-600">
                        Booking #{booking._id}
                    </span>
                    <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ring-1 ${statusStyles[booking.status]}`}
                    >
                        {booking.status}
                    </span>
                </div>
            </div>



            <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
                <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
                    <div className="bg-linear-to-br from-blue-600 to-blue-700 p-5 text-white sm:p-6">
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex min-w-0 items-center gap-3">
                                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
                                    <TrainFront className="size-5" aria-hidden="true" />
                                </span>

                                <div className="min-w-0">
                                    <h2 className="truncate text-xl font-bold tracking-tight sm:text-2xl">
                                        {booking.trainName}
                                    </h2>
                                    <p className="mt-0.5 text-xs text-blue-100 sm:text-sm">
                                        Train {booking.trainNumber}
                                    </p>
                                </div>
                            </div>

                            <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-700">
                                ৳{booking.pricePerSeat} / seat
                            </span>
                        </div>

                        <div className="mt-7 flex items-center gap-3">
                            <div className="min-w-0 flex-1">
                                <p className="text-[10px] font-semibold tracking-[0.18em] text-blue-100 uppercase">
                                    From
                                </p>
                                <p className="mt-1 truncate text-base font-semibold sm:text-lg">
                                    {booking.from}
                                </p>
                                <p className="mt-1 flex items-center gap-1 text-xs text-blue-100">
                                    <Clock className="size-3.5" aria-hidden="true" />
                                    {booking.departureTime}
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
                                    {booking.to}
                                </p>
                                <p className="mt-1 flex items-center justify-end gap-1 text-xs text-blue-100">
                                    <Clock className="size-3.5" aria-hidden="true" />
                                    {booking.arrivalTime}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-px border-t bg-slate-100 sm:grid-cols-3">
                        <div className="flex items-center gap-3 bg-card p-4 sm:p-5">
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                                <Ticket className="size-4" aria-hidden="true" />
                            </span>
                            <div>
                                <p className="text-[10px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                                    Seats
                                </p>
                                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                                    {booking.seats}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 bg-card p-4 sm:p-5">
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                                <CreditCard className="size-4" aria-hidden="true" />
                            </span>
                            <div>
                                <p className="text-[10px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                                    Total
                                </p>
                                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                                    ৳{booking.totalAmount.toLocaleString()}
                                </p>
                            </div>
                        </div>

                        <div className="col-span-2 flex items-center gap-3 bg-card p-4 sm:col-span-1 sm:p-5">
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                                <Clock className="size-4" aria-hidden="true" />
                            </span>
                            <div>
                                <p className="text-[10px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                                    Booked on
                                </p>
                                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                                    {new Date(booking.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="border-t p-5 sm:p-6">
                        <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-slate-500 uppercase">
                            <Users className="size-3.5" aria-hidden="true" />
                            Passengers
                        </div>

                        <ul className="mt-3 flex flex-col gap-2">
                            {booking.passengers.map((passenger, index) => (
                                <li
                                    key={`${passenger}-${index}`}
                                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/60 px-3 py-2.5"
                                >
                                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-blue-600 text-xs font-semibold text-white">
                                        {index + 1}
                                    </span>
                                    <span className="truncate text-sm font-medium text-slate-800">
                                        {passenger}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <aside className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6 lg:sticky lg:top-6">
                    <div className="mb-5 flex items-center gap-3 border-b pb-4">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                            <CreditCard className="size-5" aria-hidden="true" />
                        </span>
                        <div>
                            <h2 className="text-base font-semibold text-slate-900">Payment summary</h2>
                            <p className="text-xs text-slate-500">Pay securely with SSLCommerz.</p>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3 text-sm">
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-slate-500">
                                ৳{booking.pricePerSeat} × {booking.seats}{" "}
                                {booking.seats === 1 ? "seat" : "seats"}
                            </span>
                            <span className="font-medium text-slate-900">
                                ৳{booking.totalAmount.toLocaleString()}
                            </span>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-slate-500">Service charge</span>
                            <span className="font-medium text-emerald-600">Free</span>
                        </div>
                        <div className="mt-1 flex items-center justify-between gap-3 border-t pt-3">
                            <span className="font-semibold text-slate-900">Total payable</span>
                            <span className="text-lg font-bold text-slate-900">
                                ৳{booking.totalAmount.toLocaleString()}
                            </span>
                        </div>
                    </div>

                    <div className="mt-5">
                        {booking.status === "paid" ? (
                            <div className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">
                                <CheckCircle2 className="size-4" aria-hidden="true" />
                                This booking is already paid
                            </div>
                        ) : booking.status === "cancelled" ? (
                            <div className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">
                                <XCircle className="size-4" aria-hidden="true" />
                                This booking was cancelled
                            </div>
                        ) : (
                            <PayButton bookingId={booking._id} amount={booking.totalAmount} />
                        )}
                    </div>

                    <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
                        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                        Your payment is processed by SSLCommerz. Railway Express never stores your card details.
                    </p>
                </aside>
            </div>
        </div>
    );
};

export default PaymentPage;
