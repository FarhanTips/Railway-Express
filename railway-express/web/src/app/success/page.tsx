import { CheckCircle2, Home, Ticket } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Payment successful — Railway Express",
};

export default function SuccessPage() {
  return (
    <section className="flex flex-1 items-center justify-center px-4 py-16 sm:px-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xl shadow-slate-900/5 sm:p-8">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-50 ring-8 ring-emerald-50/50">
          <CheckCircle2 className="size-8 text-emerald-600" aria-hidden="true" />
        </span>

        <h1 className="mt-6 text-2xl font-bold tracking-tight text-slate-900">
          Payment successful
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Thank you! Your ticket is confirmed. A confirmation has been sent to
          your email.
        </p>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <Home className="size-4" aria-hidden="true" />
            Back to home
          </Link>
          <Link
            href="/browse-trains"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700"
          >
            <Ticket className="size-4" aria-hidden="true" />
            Browse trains
          </Link>
        </div>
      </div>
    </section>
  );
}
