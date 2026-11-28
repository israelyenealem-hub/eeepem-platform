"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Lock, ShieldCheck } from "lucide-react";
import { submitSalarySurveyAction, type SalarySurveyState } from "./actions";

interface DisciplineOption {
  id: string;
  name: string;
}

const ETHIOPIAN_REGIONS = [
  "Addis Ababa", "Afar", "Amhara", "Benishangul-Gumuz", "Central Ethiopia",
  "Dire Dawa", "Gambela", "Harari", "Oromia", "Sidama", "Somali",
  "South Ethiopia", "South West Ethiopia", "Tigray", "Diaspora / Abroad",
];

const INITIAL_STATE: SalarySurveyState = {};

export function SalarySurveyForm({
  disciplines,
  isAuthenticated,
}: {
  disciplines: DisciplineOption[];
  isAuthenticated: boolean;
}) {
  const [state, formAction, isPending] = useActionState(
    submitSalarySurveyAction,
    INITIAL_STATE
  );

  if (!isAuthenticated) {
    return (
      <div className="rounded-xl border border-navy-100 bg-navy-50 p-6">
        <div className="flex items-start gap-3">
          <Lock className="mt-0.5 h-5 w-5 shrink-0 text-navy-900" />
          <div>
            <h3 className="text-base font-bold text-navy-900">
              Sign In to Submit Anonymized Salary Data
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              We verify your membership to prevent duplicate entries, then strip your identity using a one-way cryptographic hash before saving your salary band.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/auth/login"
                className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Sign In
              </Link>
              <Link
                href="/auth/register"
                className="rounded-lg bg-equity-700 px-4 py-2 text-sm font-semibold text-white hover:bg-equity-600"
              >
                Register as an Engineer
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      <div className="flex items-start gap-3 rounded-xl border border-equity-600/20 bg-equity-50 p-4 text-xs text-slate-700">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-equity-700" />
        <p>
          <strong>Privacy Guarantee:</strong> Your name, email, and user ID are <strong>never</strong> stored in the salary table. Only a one-way SHA-256 hash is used to ensure one submission per reporting period (2026-Q4).
        </p>
      </div>

      {state.error && (
        <div className="rounded-lg border border-crimson-700/30 bg-crimson-50 p-3 text-sm text-crimson-700">
          {state.error}
        </div>
      )}
      {state.success && (
        <div className="rounded-lg border border-equity-600/30 bg-equity-50 p-3 text-sm text-equity-700">
          {state.success}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-navy-900">
            Engineering Discipline *
          </label>
          <select
            name="discipline_id"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none"
          >
            <option value="">Select discipline...</option>
            {disciplines.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-navy-900">
            Employment Sector *
          </label>
          <select
            name="employment_sector"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none"
          >
            <option value="">Select sector...</option>
            <option value="public_government">Public / Government</option>
            <option value="private_contractor">Private Contractor</option>
            <option value="private_consultant">Engineering Consultant</option>
            <option value="ngo_international">NGO / International Org</option>
            <option value="academia_research">Academia / Research</option>
            <option value="manufacturing_industry">Manufacturing / Industry</option>
            <option value="tech_telecom">Tech / Telecom / Banking</option>
            <option value="self_employed">Self-Employed</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-navy-900">
            Years of Experience *
          </label>
          <select
            name="experience_band"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none"
          >
            <option value="0-1">0–1 years (Entry / Junior)</option>
            <option value="2-4">2–4 years (Mid-Level)</option>
            <option value="5-9">5–9 years (Senior)</option>
            <option value="10-14">10–14 years (Lead / Principal)</option>
            <option value="15+">15+ years (Executive / Specialist)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-navy-900">
            Job Title / Position *
          </label>
          <input
            name="job_position"
            required
            maxLength={120}
            placeholder="e.g. Site Engineer, Hydraulic Design Engineer"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-navy-900">
            Monthly Gross Salary Band (ETB) *
          </label>
          <select
            name="salary_band_code"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none"
          >
            <option value="">Select monthly gross band...</option>
            <option value="UNDER_10K">Under 10,000 ETB</option>
            <option value="10K_15K">10,000 – 15,000 ETB</option>
            <option value="15K_25K">15,001 – 25,000 ETB</option>
            <option value="25K_40K">25,001 – 40,000 ETB</option>
            <option value="40K_60K">40,001 – 60,000 ETB</option>
            <option value="60K_90K">60,001 – 90,000 ETB</option>
            <option value="OVER_90K">Over 90,000 ETB</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-navy-900">
            Work Region *
          </label>
          <select
            name="region"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none"
          >
            <option value="">Select region...</option>
            {ETHIOPIAN_REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-navy-900">
            Pay Fairness Rating (1 = Very Unfair, 5 = Fair) *
          </label>
          <select
            name="fairness_rating"
            required
            defaultValue="3"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none"
          >
            <option value="1">1 — Severely Underpaid</option>
            <option value="2">2 — Below Market / Unfair</option>
            <option value="3">3 — Moderate / Acceptable</option>
            <option value="4">4 — Competitive</option>
            <option value="5">5 — Fair & Well-Compensated</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-navy-900">
            Benefits Summary (Optional)
          </label>
          <input
            name="benefits_summary"
            maxLength={300}
            placeholder="e.g. Transport allowance, medical, per diem"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-equity-700 px-6 py-3 text-sm font-semibold text-white hover:bg-equity-600 disabled:opacity-60"
      >
        {isPending ? "Submitting Anonymized Entry..." : "Submit Anonymized Salary Entry"}
      </button>
    </form>
  );
}
