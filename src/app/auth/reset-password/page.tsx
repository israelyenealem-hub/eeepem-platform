"use client";

import { useActionState } from "react";
import Link from "next/link";
import { requestPasswordResetAction, type AuthActionState } from "@/app/auth/actions";

const INITIAL_STATE: AuthActionState = {};

export default function ResetPasswordPage() {
  const [state, formAction, isPending] = useActionState(requestPasswordResetAction, INITIAL_STATE);

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-navy-900">Reset Password</h1>
        <p className="mt-1.5 text-sm text-slate-600">Enter your registered email address to receive a recovery link.</p>

        <form action={formAction} className="mt-6 space-y-5">
          {state.error && <div className="rounded-lg bg-crimson-50 p-3 text-sm text-crimson-700">{state.error}</div>}
          {state.success && <div className="rounded-lg bg-equity-50 p-3 text-sm text-equity-700">{state.success}</div>}
          <div>
            <label className="block text-sm font-medium text-navy-900">Email Address</label>
            <input type="email" name="email" required className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none" />
          </div>
          <button type="submit" disabled={isPending} className="w-full rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60">
            {isPending ? "Sending link..." : "Send Recovery Link"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          <Link href="/auth/login" className="font-semibold text-navy-900 hover:underline">Back to Sign In</Link>
        </p>
      </div>
    </div>
  );
}
