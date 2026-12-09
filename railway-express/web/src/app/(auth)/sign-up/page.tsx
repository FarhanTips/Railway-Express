"use client"

import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"
import { ArrowRight, Check, Eye, EyeOff, Loader2, Lock, Mail, User } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { SyntheticEvent, useState } from "react"

const inputClassName =
    "h-11 rounded-xl border-slate-200 bg-slate-50/60 pl-11 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"

const passwordRules = [
    "Minimum 6 characters",
    "At least one uppercase letter (A-Z)",
    "At least one lowercase letter (a-z)",
]

export default function SignUpPage() {
    const router = useRouter()
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleSignUp = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()

        const formData = new FormData(e.currentTarget)
        setLoading(true)

        const { error } = await authClient.signUp.email({
            name: String(formData.get("name")),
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
            description: "Account created! Please sign in to continue.",
        })

        router.push("/sign-in")
    }

    return (
        <div>
            <div className="mb-7">
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-blue-700 uppercase ring-1 ring-blue-100">
                    <span className="size-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                    Get started
                </span>

                <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Create your account
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    A few details and you&apos;re ready to book your next trip.
                </p>
            </div>

            <form onSubmit={handleSignUp}>
                <FieldGroup className="gap-5">
                    <Field>
                        <FieldLabel htmlFor="name" className="text-sm font-medium text-slate-700">
                            Full name
                        </FieldLabel>
                        <div className="relative">
                            <User
                                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400"
                                aria-hidden="true"
                            />
                            <Input
                                id="name"
                                type="text"
                                name="name"
                                autoComplete="name"
                                placeholder="Your full name"
                                minLength={3}
                                required
                                className={inputClassName}
                            />
                        </div>
                    </Field>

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
                                autoComplete="new-password"
                                placeholder="Create a strong password"
                                required
                                minLength={6}
                                maxLength={18}
                                pattern="(?=.*[A-Z])(?=.*[a-z]).{6,}"
                                title="Use 6-18 characters with at least one uppercase and one lowercase letter."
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

                        <ul className="mt-2 flex flex-col gap-1.5">
                            {passwordRules.map((rule) => (
                                <li
                                    key={rule}
                                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-500"
                                >
                                    <Check className="mt-0.5 size-3.5 shrink-0 text-blue-500" aria-hidden="true" />
                                    <span>{rule}</span>
                                </li>
                            ))}
                        </ul>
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
                                    Creating account...
                                </>
                            ) : (
                                <>
                                    Create account
                                    <ArrowRight className="size-4" aria-hidden="true" />
                                </>
                            )}
                        </Button>

                        <FieldDescription className="text-center text-sm text-slate-500">
                            Already have an account?{" "}
                            <Link
                                href="/sign-in"
                                className="font-semibold text-blue-600 underline-offset-4 hover:text-blue-700 hover:underline"
                            >
                                Sign in
                            </Link>
                        </FieldDescription>
                    </Field>
                </FieldGroup>
            </form>
        </div>
    )
}
