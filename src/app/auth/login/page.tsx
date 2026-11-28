"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signInAction, type AuthActionState } from "@/app/auth/actions";

const INITIAL_STATE: AuthActionState = {};

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(signInAction, INITIAL_STATE);

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-navy-900">Member Sign In</h1>
        <p className="mt-1.5 text-sm text-slate-600">Access your EEEPEM profile, petitions, and research portals.</p>

        <form action={formAction} className="mt-6 space-y-5">
          {state.error && <div className="rounded-lg border border-crimson-700/30 bg-crimson-50 p-3 text-sm text-crimson-700">{state.error}</div>}
          <div>
            <label className="block text-sm font-medium text-navy-900">Email Address</label>
            <input type="email" name="email" required className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none" />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-navy-900">Password</label>
              <Link href="/auth/reset-password" className="text-xs font-medium text-navy-700 hover:underline">Forgot password?</Link>
            </div>
            <input type="password" name="password" required className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none" />
          </div>
          <button type="submit" disabled={isPending} className="w-full rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60">
            {isPending ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          New to EEEPEM? <Link href="/auth/register" className="font-semibold text-equity-700 hover:underline">Register as an Engineer</Link>
        </p>
      </div>
    </div>
  );
}
