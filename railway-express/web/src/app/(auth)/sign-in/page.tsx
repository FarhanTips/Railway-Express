"use client"

import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { SyntheticEvent, useState } from "react"

const inputClassName =
    "h-11 rounded-xl border-slate-200 bg-slate-50/60 pl-11 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"

export default function SignInPage() {
    const router = useRouter()
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleSignIn = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()

        const formData = new FormData(e.currentTarget)
        setLoading(true)

        const { error } = await authClient.signIn.email({
            email: String(formData.get("email")),
            password: String(formData.get("password")),
        })

        setLoading(false)

        if (error) {
            toast.add({
                type: "error",
                description: error.message ?? "Something went wrong!",
                priority: "high",
            })
            return
        }

        toast.add({
            type: "success",
            description: "Logged in successfully!",
        })

        router.push("/")
        router.refresh()
    }

    return (
        <div>
            <div className="mb-7">
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-blue-700 uppercase ring-1 ring-blue-100">
                    <span className="size-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                    Welcome back
                </span>

                <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Sign in to RailwayExpress
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    Enter your email and password to continue your journey.
                </p>
            </div>

            <form onSubmit={handleSignIn}>
                <FieldGroup className="gap-5">
                    <Field>
                        <FieldLabel htmlFor="email" className="text-sm font-medium text-slate-700">
                            Email
                        </FieldLabel>
                        <div className="relative">
                            <Mail
                                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400"
                                aria-hidden="true"
                            />
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                required
                                className={inputClassName}
                            />
                        </div>
                    </Field>

                    <Field>
                        <FieldLabel htmlFor="password" className="text-sm font-medium text-slate-700">
                            Password
                        </FieldLabel>
                        <div className="relative">
                            <Lock
                                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400"
                                aria-hidden="true"
                            />
                            <Input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                required
                                minLength={6}
                                className={`${inputClassName} pr-11`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((value) => !value)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-slate-400 transition-colors hover:text-slate-700 focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:outline-none"
                            >
                                {showPassword ? (
                                    <EyeOff className="size-4" aria-hidden="true" />
                                ) : (
                                    <Eye className="size-4" aria-hidden="true" />
                                )}
                            </button>
                        </div>
                    </Field>

                    <Field className="pt-1">
                        <Button
                            type="submit"
                            disabled={loading}
                            className="h-11 w-full cursor-pointer gap-2 rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition-colors hover:bg-blue-700 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    Sign in
                                    <ArrowRight className="size-4" aria-hidden="true" />
                                </>
                            )}
                        </Button>

                        <FieldDescription className="text-center text-sm text-slate-500">
                            Don&apos;t have an account?{" "}
                            <Link
                                href="/sign-up"
                                className="font-semibold text-blue-600 underline-offset-4 hover:text-blue-700 hover:underline"
                            >
                                Create one
                            </Link>
                        </FieldDescription>
                    </Field>
                </FieldGroup>
            </form>
        </div>
    )
}
