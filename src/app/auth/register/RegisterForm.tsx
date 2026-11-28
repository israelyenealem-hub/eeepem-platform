"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signUpAction, type AuthActionState } from "@/app/auth/actions";

interface OptionItem { id: string; name: string; }

const ETHIOPIAN_REGIONS = [
  "Addis Ababa", "Afar", "Amhara", "Benishangul-Gumuz", "Central Ethiopia",
  "Dire Dawa", "Gambela", "Harari", "Oromia", "Sidama", "Somali",
  "South Ethiopia", "South West Ethiopia", "Tigray", "Diaspora / Abroad",
];

const INITIAL_STATE: AuthActionState = {};

export function RegisterForm({ disciplines, universities }: { disciplines: OptionItem[]; universities: OptionItem[]; }) {
  const [state, formAction, isPending] = useActionState(signUpAction, INITIAL_STATE);

  return (
    <form action={formAction} className="mt-8 space-y-6">
      {state.error && (
        <div className="rounded-lg border border-crimson-700/30 bg-crimson-50 p-4 text-sm text-crimson-700">{state.error}</div>
      )}
      {state.success && (
        <div className="rounded-lg border border-equity-600/30 bg-equity-50 p-4 text-sm text-equity-700">{state.success}</div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-navy-900">Full Name *</label>
          <input name="full_name" required placeholder="e.g. Abebe Kebede" className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy-900">Email Address *</label>
          <input type="email" name="email" required placeholder="engineer@example.com" className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy-900">Password *</label>
          <input type="password" name="password" required minLength={8} placeholder="Min. 8 chars (letters & numbers)" className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy-900">Telephone (Optional)</label>
          <input type="tel" name="phone" placeholder="+251 9..." className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy-900">Engineering Discipline *</label>
          <select name="discipline_id" required className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none">
            <option value="">Select discipline...</option>
            {disciplines.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-navy-900">Exact Degree Title *</label>
          <input name="exact_degree_title" required placeholder="e.g. BSc in Hydraulics & Water Resources Engineering" className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy-900">University *</label>
          <select name="university_id" required className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none">
            <option value="">Select university...</option>
            {universities.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-navy-900">Graduation Year *</label>
          <input type="number" name="graduation_year" required min={1950} max={2035} placeholder="e.g. 2022" className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy-900">Current Employment Status *</label>
          <select name="employment_status" required className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none">
            <option value="employed_in_field">Employed in Engineering Field</option>
            <option value="employed_outside_field">Employed Outside Field</option>
            <option value="underemployed">Underemployed</option>
            <option value="unemployed_seeking">Unemployed (Seeking Work)</option>
            <option value="self_employed">Self-Employed / Freelance</option>
            <option value="graduate_student">Graduate Student</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-navy-900">Employment Sector</label>
          <select name="employment_sector" className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none">
            <option value="">Select sector (if employed)...</option>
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
          <label className="block text-sm font-medium text-navy-900">Region *</label>
          <select name="region" required className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none">
            <option value="">Select region...</option>
            {ETHIOPIAN_REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-navy-900">City *</label>
          <input name="city" required placeholder="e.g. Addis Ababa" className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy-900">Years of Experience *</label>
          <input type="number" name="years_experience" required min={0} max={60} step="0.5" defaultValue="0" className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy-900">Gender (Optional)</label>
          <select name="gender" className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-navy-900 focus:outline-none">
            <option value="">Prefer not to specify</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="prefer_not_to_say">Prefer not to say</option>
          </select>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-navy-50 p-4">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-slate-700">
          <input type="checkbox" name="data_consent_given" required className="mt-1 h-4 w-4 rounded border-slate-300 text-equity-700" />
          <span>
            <strong>Informed Consent:</strong> I consent to EEEPEM collecting and securely storing my registration details solely for member verification, petition authentication, and anonymized national engineering employment statistics. My personal contact details will never be publicly disclosed.
          </span>
        </label>
      </div>

      <button type="submit" disabled={isPending} className="w-full rounded-lg bg-equity-700 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-equity-600 disabled:opacity-60">
        {isPending ? "Creating Account..." : "Complete Engineer Registration"}
      </button>

      <p className="text-center text-sm text-slate-600">
        Already registered? <Link href="/auth/login" className="font-semibold text-navy-900 hover:underline">Sign in here</Link>
      </p>
    </form>
  );
}
