import Link from "next/link";
import { ArrowRight, FileWarning, Scale, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function HomePage() {
  const supabase = await createClient();

  const [
    { count: activePetitionsCount },
    { count: verifiedReportsCount },
    { data: benchmarks },
  ] = await Promise.all([
    supabase
      .from("petitions")
      .select("*", { count: "exact", head: true })
      .eq("status", "active"),
    supabase
      .from("vacancy_reports")
      .select("*", { count: "exact", head: true })
      .eq("status", "verified"),
    supabase.from("public_salary_benchmarks").select("sample_size"),
  ]);

  const totalSurveyResponses = (benchmarks ?? []).reduce(
    (sum, row) => sum + Number(row.sample_size ?? 0),
    0
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-navy-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-navy-800 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy-100">
              Ethiopia Engineering Advocacy &amp; Transparency
            </span>
            <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
              Fair Recognition, Transparent Pay, and Merit-Based Opportunity for Ethiopian Engineers
            </h1>
            <p className="mt-4 text-base leading-relaxed text-navy-100 sm:text-lg">
              EEEPEM unifies verified engineering petitions, anonymized salary benchmarking, and documented vacancy exclusion evidence to advocate for equitable standards across public and private employers.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/petitions"
                className="inline-flex items-center gap-2 rounded-lg bg-equity-700 px-5 py-3 text-sm font-semibold text-white hover:bg-equity-600"
              >
                Explore Active Petitions <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/salary-survey"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15"
              >
                Take Salary Survey
              </Link>
              <Link
                href="/report-exclusion"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Report Vacancy Exclusion
              </Link>
            </div>
          </div>

          {/* Live Summary Strip */}
          <div className="mt-12 grid gap-4 border-t border-white/15 pt-8 sm:grid-cols-3">
            <div className="rounded-xl bg-navy-800/80 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-navy-100">
                Active Advocacy Petitions
              </p>
              <p className="mt-1 text-3xl font-bold text-white">
                {activePetitionsCount ?? 0}
              </p>
            </div>
            <div className="rounded-xl bg-navy-800/80 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-navy-100">
                Verified Exclusion Cases
              </p>
              <p className="mt-1 text-3xl font-bold text-white">
                {verifiedReportsCount ?? 0}
              </p>
            </div>
            <div className="rounded-xl bg-navy-800/80 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-navy-100">
                Benchmarked Survey Entries
              </p>
              <p className="mt-1 text-3xl font-bold text-white">
                {totalSurveyResponses}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <Scale className="h-6 w-6 text-navy-900" />
            <h2 className="mt-4 text-lg font-bold text-navy-900">
              Authenticated Petitions
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Sign formal petitions backed by verified engineer accounts so policy and institutional submissions carry credible weight.
            </p>
            <Link
              href="/petitions"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-equity-700 hover:underline"
            >
              View petitions <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <ShieldCheck className="h-6 w-6 text-equity-700" />
            <h2 className="mt-4 text-lg font-bold text-navy-900">
              Anonymized Salary Benchmarks
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Submit compensation bands protected by one-way cryptographic hashing, with aggregates published only once sample thresholds are met.
            </p>
            <Link
              href="/salary-survey"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-equity-700 hover:underline"
            >
              Submit survey <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <FileWarning className="h-6 w-6 text-crimson-700" />
            <h2 className="mt-4 text-lg font-bold text-navy-900">
              Vacancy Exclusion Evidence
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Log job postings that exclude qualified engineering disciplines and attach documentary evidence for moderator verification.
            </p>
            <Link
              href="/report-exclusion"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-equity-700 hover:underline"
            >
              Report a vacancy <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
