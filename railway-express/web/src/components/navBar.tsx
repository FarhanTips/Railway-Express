"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogOut, Menu, TrainFront, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Button } from "./ui/button";

const links = [
  { label: "Home", href: "#" },
  { label: "Routes", href: "#routes" },
  { label: "Schedule", href: "/browse-trains" },
  { label: "Offers", href: "#offers" },
  { label: "Support", href: "#support" },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function NavBar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const handleSignOut = async () => {
    setOpen(false);
    await authClient.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <span className="grid size-9 place-items-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/30">
            <TrainFront className="size-5" />
          </span>
          <span className="text-lg font-semibold tracking-tight text-slate-900">
            Railway<span className="text-blue-600">Express</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {isPending ? (
            <div className="h-9 w-36 animate-pulse rounded-full bg-slate-100" />
          ) : user ? (
            <div className="flex gap-3 items-center">
              <Link href={`/${session?.user.userRole}`}><Button>Dashboard</Button></Link>

              <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 py-1 pr-1 pl-1">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-blue-600 text-xs font-semibold text-white">
                  {getInitials(user.name)}
                </span>
                <span className="max-w-32 truncate px-1 text-sm font-medium text-slate-700">
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={handleSignOut}
                  aria-label="Sign out"
                  title="Sign out"
                  className="grid size-7 cursor-pointer place-items-center rounded-full text-slate-400 transition-colors hover:bg-white hover:text-red-600"
                >
                  <LogOut className="size-4" />
                </button>

              </div>
            </div>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:text-slate-900"
              >
                Sign in
              </Link>
              <Link
                href="#book"
                className="inline-flex h-9 items-center rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition-colors hover:bg-blue-700"
              >
                Book a ticket
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="grid size-9 place-items-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 pt-2 pb-4 md:hidden">
          <nav className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {user ? (
            <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-2">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                {getInitials(user.name)}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-slate-700">
                {user.name}
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-500 transition-colors hover:bg-white hover:text-blue-600"
              >
                <LogOut className="size-4" />
                Sign out
              </button>
            </div>
          ) : (
            <Link
              href="/sign-in"
              onClick={() => setOpen(false)}
              className="mt-2 flex h-10 items-center justify-center rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Sign in
            </Link>
          )}

          <Link
            href="#book"
            onClick={() => setOpen(false)}
            className="mt-2 flex h-10 items-center justify-center rounded-lg bg-blue-600 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Book a ticket
          </Link>
        </div>
      )}
    </header>
  );
}
