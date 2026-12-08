import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  Search,
  ShieldCheck,
  Star,
  TicketCheck,
  TrainFront,
} from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 size-72 rounded-full bg-blue-200/50 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-0 size-72 rounded-full bg-cyan-200/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
            <span className="size-1.5 rounded-full bg-blue-600" />
            200+ routes · Daily departures
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Book your train tickets{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              in seconds.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base text-slate-600 sm:text-lg">
            Compare routes, choose your seat and travel comfortably across the
            country — all from one simple place.
          </p>
        </div>

        <form
          id="book"
          className="mx-auto mt-10 max-w-4xl scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-900/5 sm:mt-12 sm:p-4"
        >
          <div className="grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto]">
            <Field icon={MapPin} label="From" placeholder="Dhaka" name="from" />
            <Field
              icon={MapPin}
              label="To"
              placeholder="Chattogram"
              name="to"
            />

            <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 transition-colors focus-within:border-blue-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20">
              <CalendarDays className="size-5 shrink-0 text-blue-600" />
              <span className="flex min-w-0 flex-col text-left">
                <span className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                  Date
                </span>
                <input
                  type="date"
                  name="date"
                  className="w-full min-w-0 bg-transparent text-sm font-medium text-slate-900 outline-none"
                />
              </span>
            </label>

            <button
              type="button"
              className="inline-flex h-full min-h-14 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2"
            >
              <Search className="size-4" />
              Search trains
            </button>
          </div>
        </form>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm">
          <span className="text-slate-500">Popular:</span>
          {[
            "Dhaka → Chattogram",
            "Dhaka → Sylhet",
            "Khulna → Rajshahi",
          ].map((route) => (
            <Link
              key={route}
              href="#"
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-700"
            >
              {route}
            </Link>
          ))}
        </div>

        <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
          <Stat icon={TrainFront} value="200+" label="Routes covered" />
          <Stat icon={TicketCheck} value="1.2M+" label="Tickets booked" />
          <Stat icon={Star} value="4.9/5" label="Traveler rating" />
        </dl>

        <p className="mt-10 flex items-center justify-center gap-1.5 text-xs text-slate-400">
          <ShieldCheck className="size-3.5 text-blue-500" />
          Secure payments · Instant confirmation · Free cancellation
        </p>
      </div>
    </section>
  );
}

function Field({
  icon: Icon,
  label,
  placeholder,
  name,
}: {
  icon: typeof MapPin;
  label: string;
  placeholder: string;
  name: string;
}) {
  return (
    <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 transition-colors focus-within:border-blue-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20">
      <Icon className="size-5 shrink-0 text-blue-600" />
      <span className="flex min-w-0 flex-col text-left">
        <span className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
          {label}
        </span>
        <input
          type="text"
          name={name}
          placeholder={placeholder}
          className="w-full min-w-0 bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400"
        />
      </span>
    </label>
  );
}

function Stat({
  icon: Icon,
  value,
  label,
}: {
  icon: typeof MapPin;
  value: string;
  label: string;
}) {
  return (
    <div className="flex items-center justify-center gap-3">
      <span className="grid size-10 place-items-center rounded-full bg-blue-50 text-blue-600">
        <Icon className="size-5" />
      </span>
      <div className="text-left">
        <dt className="sr-only">{label}</dt>
        <dd className="text-lg font-semibold text-slate-900">{value}</dd>
        <dd className="text-xs text-slate-500">{label}</dd>
      </div>
    </div>
  );
}
