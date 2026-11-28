import { createClient } from "@/lib/supabase/server";
import { SalarySurveyForm } from "./SalarySurveyForm";

export default async function SalarySurveyPage() {
  const supabase = await createClient();
  const [
    { data: { user } },
    { data: disciplines },
    { data: benchmarks },
  ] = await Promise.all([
    supabase.auth.getUser(),
    supabase
      .from("engineering_disciplines")
      .select("id, name")
      .eq("is_active", true)
      .order("name"),
    supabase.from("public_salary_benchmarks").select("*"),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-equity-700">
          Compensation Transparency
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900 sm:text-4xl">
          Anonymized Engineering Salary Survey
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          Contribute to Ethiopia&apos;s first verified, privacy-preserving engineering salary benchmark. Aggregate figures are published only when a discipline-sector group reaches at least 5 submissions.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <h2 className="mb-5 text-lg font-bold text-navy-900">
          Submit Your 2026-Q4 Compensation Data
        </h2>
        <SalarySurveyForm
          disciplines={disciplines ?? []}
          isAuthenticated={Boolean(user)}
        />
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-navy-900">
          Published Public Benchmarks (n &ge; 5)
        </h2>
        {!benchmarks || benchmarks.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
            Benchmarks will appear automatically once at least 5 engineers submit data for the same discipline, sector, and experience band.
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600">
                <tr>
                  <th className="px-4 py-3">Discipline</th>
                  <th className="px-4 py-3">Sector</th>
                  <th className="px-4 py-3">Experience</th>
                  <th className="px-4 py-3">Avg Midpoint (ETB)</th>
                  <th className="px-4 py-3">Fairness</th>
                  <th className="px-4 py-3">Sample</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {benchmarks.map((row, i) => (
                  <tr key={i}>
                    <td className="px-4 py-3 font-medium text-navy-900">{row.discipline_name}</td>
                    <td className="px-4 py-3 text-slate-600">{row.employment_sector}</td>
                    <td className="px-4 py-3 text-slate-600">{row.experience_band} yrs</td>
                    <td className="px-4 py-3 font-semibold text-equity-700">
                      {Number(row.avg_midpoint_salary).toLocaleString()} {row.currency}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{row.avg_fairness_rating} / 5</td>
                    <td className="px-4 py-3 text-slate-500">n = {row.sample_size}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
