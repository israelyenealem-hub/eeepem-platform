import { createClient } from "@/lib/supabase/server";
import { formatEthiopiaDate } from "@/lib/utils/formatters";
import { VacancyReportForm } from "./VacancyReportForm";

export default async function ReportExclusionPage() {
  const supabase = await createClient();
  const [{ data: { user } }, { data: disciplines }] = await Promise.all([
    supabase.auth.getUser(),
    supabase
      .from("engineering_disciplines")
      .select("id, name")
      .eq("is_active", true)
      .order("name"),
  ]);

  let myReports: Array<{
    id: string;
    employer_name: string;
    vacancy_title: string;
    status: string;
    created_at: string;
  }> = [];

  if (user) {
    const { data } = await supabase
      .from("vacancy_reports")
      .select("id, employer_name, vacancy_title, status, created_at")
      .eq("reporter_id", user.id)
      .order("created_at", { ascending: false });
    myReports = data ?? [];
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-equity-700">
          Evidence Documentation
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900 sm:text-4xl">
          Report Vacancy Exclusion
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          Document job announcements that unfairly exclude qualified engineering disciplines by narrow degree title. Verified cases strengthen EEEPEM&apos;s formal policy submissions.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <VacancyReportForm
          disciplines={disciplines ?? []}
          isAuthenticated={Boolean(user)}
        />
      </div>

      {user && (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-navy-900">Your Submitted Reports</h2>
          {myReports.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">
              You have not submitted any vacancy exclusion reports yet.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {myReports.map((r) => (
                <div
                  key={r.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm"
                >
                  <div>
                    <p className="font-semibold text-navy-900">{r.vacancy_title}</p>
                    <p className="text-xs text-slate-500">
                      {r.employer_name} • Submitted {formatEthiopiaDate(r.created_at)}
                    </p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase text-navy-900">
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
