import { CalendarClock, Home, MinusCircle } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Payment cancelled — Railway Express",
};

export default function CancelPage() {
  return (
    <section className="flex flex-1 items-center justify-center px-4 py-16 sm:px-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xl shadow-slate-900/5 sm:p-8">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-amber-50 ring-8 ring-amber-50/50">
          <MinusCircle className="size-8 text-amber-600" aria-hidden="true" />
        </span>

        <h1 className="mt-6 text-2xl font-bold tracking-tight text-slate-900">
          Payment cancelled
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          You cancelled the payment. Your seats are still held for a short time,
          so you can complete the booking whenever you are ready.
        </p>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Link
            href="/browse-trains"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <CalendarClock className="size-4" aria-hidden="true" />
            Resume booking
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700"
          >
            <Home className="size-4" aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
