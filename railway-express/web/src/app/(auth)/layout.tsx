import Link from "next/link";
import { Check, TicketCheck, TrainFront, ShieldCheck } from "lucide-react";

const features = [
  "200+ routes across the country",
  "Instant ticket confirmation",
  "Secure payments & free cancellation",
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 px-4 py-8 sm:px-6 sm:py-12">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50 [background-image:linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-16 size-72 rounded-full bg-blue-200/50 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -bottom-24 size-72 rounded-full bg-cyan-200/40 blur-3xl"
      />

      <div className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 lg:grid lg:grid-cols-2">
        {/* Brand panel */}
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 p-10 text-white lg:flex">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
          />

          <Link href="/" className="relative flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-xl bg-white/15 ring-1 ring-white/25 backdrop-blur">
              <TrainFront className="size-5" />
            </span>
            <span className="text-lg font-semibold tracking-tight">
              Railway<span className="text-cyan-200">Express</span>
            </span>
          </Link>

          <div className="relative">
            <h1 className="text-3xl leading-tight font-bold tracking-tight">
              Your journey starts here.
            </h1>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-blue-50/90">
              Sign in to compare routes, pick your seat and book train tickets in
              seconds.
            </p>

            <ul className="mt-8 flex flex-col gap-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm text-blue-50">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white/15">
                    <Check className="size-3.5" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex items-center gap-5 text-sm text-blue-50/80">
            <span className="flex items-center gap-1.5">
              <TicketCheck className="size-4" />
              1.2M+ tickets
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="size-4" />
              Safe & secure
            </span>
          </div>
        </aside>

        {/* Form panel */}
        <div className="p-6 sm:p-10 lg:p-12">
          <Link href="/" className="mb-8 flex items-center gap-2.5 lg:hidden">
            <span className="grid size-9 place-items-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/30">
              <TrainFront className="size-5" />
            </span>
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              Railway<span className="text-blue-600">Express</span>
            </span>
          </Link>

          {children}
        </div>
      </div>
    </div>
  );
}
