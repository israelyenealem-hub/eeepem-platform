"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Lock, Upload } from "lucide-react";
import { submitVacancyReportAction, type VacancyReportState } from "./actions";

interface DisciplineOption {
  id: string;
  name: string;
}

const INITIAL_STATE: VacancyReportState = {};

export function VacancyReportForm({
  disciplines,
  isAuthenticated,
}: {
  disciplines: DisciplineOption[];
  isAuthenticated: boolean;
}) {
  const [state, formAction, isPending] = useActionState(
    submitVacancyReportAction,
    INITIAL_STATE
  );

  if (!isAuthenticated) {
    return (
      <div className="rounded-xl border border-navy-100 bg-navy-50 p-6">
        <div className="flex items-start gap-3">
          <Lock className="mt-0.5 h-5 w-5 shrink-0 text-navy-900" />
          <div>
            <h3 className="text-base font-bold text-navy-900">
              Sign In to Report Vacancy Exclusion
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Reports require a registered EEEPEM account so our moderators can verify evidence before including cases in institutional briefs.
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
            Employer / Institution Name *
          </label>
          <input
            name="employer_name"
            required
            placeholder="e.g. Ethiopian Roads Administration / ABC Construction"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-navy-900">
            Advertised Vacancy Title *
          </label>
          <input
            name="vacancy_title"
            required
            placeholder="e.g. Drainage & Culvert Site Engineer"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-navy-900">
            Vacancy Reference No. (Optional)
          </label>
          <input
            name="vacancy_reference"
            placeholder="e.g. REF-2026/042"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-navy-900">
            Publication Date (Optional)
          </label>
          <input
            type="date"
            name="publication_date"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-navy-900">
            Excluded Engineering Discipline *
          </label>
          <select
            name="excluded_discipline_id"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none"
          >
            <option value="">Select excluded discipline...</option>
            {disciplines.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-navy-900">
            Your Engineering Discipline *
          </label>
          <select
            name="reporter_discipline_id"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none"
          >
            <option value="">Select your discipline...</option>
            {disciplines.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-navy-900">
            Qualification Stated in Vacancy *
          </label>
          <input
            name="required_qualification"
            required
            placeholder='e.g. "BSc in Civil Engineering only"'
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-navy-900">
            Vacancy Link / Source URL (Optional)
          </label>
          <input
            type="url"
            name="vacancy_url"
            placeholder="https://..."
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-navy-900">
            Technical Justification / Explanation *
          </label>
          <textarea
            name="explanation"
            required
            rows={4}
            minLength={20}
            maxLength={2000}
            placeholder="Explain how the advertised duties align with the excluded discipline's curriculum and competencies..."
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-navy-900">
            Attach Vacancy Screenshot or PDF (Optional, Max 10 MB)
          </label>
          <div className="mt-1.5 flex items-center gap-3 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-3">
            <Upload className="h-4 w-4 shrink-0 text-slate-500" />
            <input
              type="file"
              name="evidence_file"
              accept=".pdf,image/png,image/jpeg,image/webp"
              className="w-full text-xs text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-navy-900 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-navy-800"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-equity-700 px-6 py-3 text-sm font-semibold text-white hover:bg-equity-600 disabled:opacity-60"
      >
        {isPending ? "Submitting Report..." : "Submit Vacancy Exclusion Report"}
      </button>
    </form>
  );
}
