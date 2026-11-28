import { redirect } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ExternalLink, FileText, ShieldAlert, XCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { formatEthiopiaDate } from "@/lib/utils/formatters";
import { moderateVacancyReportAction } from "./actions";

export default async function AdminModerationPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login");

  const { data: admin } = await supabase
    .from("admin_users")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!admin) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <ShieldAlert className="mx-auto h-10 w-10 text-crimson-700" />
        <h1 className="mt-4 text-2xl font-bold text-navy-900">Admin Access Required</h1>
        <p className="mt-2 text-sm text-slate-600">
          Your account ({user.email}) does not have moderation privileges.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Return Home
        </Link>
      </div>
    );
  }

  const { data: reports } = await supabase
    .from("vacancy_reports")
    .select(`
      id,
      employer_name,
      vacancy_title,
      vacancy_reference,
      required_qualification,
      explanation,
      vacancy_url,
      status,
      moderator_notes,
      created_at,
      evidence_documents ( id, file_name, storage_path )
    `)
    .order("created_at", { ascending: false });

  // Generate 15-minute signed URLs for private evidence files
  const reportsWithUrls = await Promise.all(
    (reports ?? []).map(async (report) => {
      const docs = await Promise.all(
        (report.evidence_documents ?? []).map(async (doc) => {
          const { data } = await supabase.storage
            .from("evidence-documents")
            .createSignedUrl(doc.storage_path, 900);
          return { ...doc, signedUrl: data?.signedUrl ?? null };
        })
      );
      return { ...report, evidence_documents: docs };
    })
  );

  const pendingCount = reportsWithUrls.filter((r) => r.status === "pending").length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-equity-700">
            Admin Console ({admin.role})
          </p>
          <h1 className="mt-1 text-3xl font-bold text-navy-900">
            Vacancy Exclusion Moderation
          </h1>
        </div>
        <div className="rounded-lg bg-navy-50 px-4 py-2 text-sm font-semibold text-navy-900">
          Pending Review: {pendingCount}
        </div>
      </div>

      {reportsWithUrls.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
          No vacancy exclusion reports have been submitted yet.
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {reportsWithUrls.map((report) => (
            <article
              key={report.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-navy-900">
                    {report.vacancy_title}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {report.employer_name}
                    {report.vacancy_reference ? ` • Ref: ${report.vacancy_reference}` : ""}
                    {" • "}Submitted {formatEthiopiaDate(report.created_at)}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${
                    report.status === "verified"
                      ? "bg-equity-50 text-equity-700"
                      : report.status === "rejected"
                      ? "bg-crimson-50 text-crimson-700"
                      : "bg-amber-50 text-amber-800"
                  }`}
                >
                  {report.status}
                </span>
              </div>

              <div className="mt-4 space-y-2 text-sm text-slate-700">
                <p>
                  <strong className="text-navy-900">Stated Qualification:</strong>{" "}
                  {report.required_qualification}
                </p>
                <p className="whitespace-pre-line">{report.explanation}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                {report.vacancy_url && (
                  <a
                    href={report.vacancy_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-navy-900 hover:bg-slate-50"
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> Source Vacancy Link
                  </a>
                )}
                {report.evidence_documents.map((doc) =>
                  doc.signedUrl ? (
                    <a
                      key={doc.id}
                      href={doc.signedUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-equity-600/30 bg-equity-50 px-3 py-1.5 text-xs font-medium text-equity-700 hover:bg-equity-100"
                    >
                      <FileText className="h-3.5 w-3.5" /> View Evidence: {doc.file_name}
                    </a>
                  ) : null
                )}
              </div>

              <form
                action={moderateVacancyReportAction}
                className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center"
              >
                <input type="hidden" name="report_id" value={report.id} />
                <input
                  name="moderator_notes"
                  defaultValue={report.moderator_notes ?? ""}
                  placeholder="Optional moderation note..."
                  className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    name="status"
                    value="verified"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-equity-700 px-4 py-2 text-xs font-semibold text-white hover:bg-equity-600"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Verify Case
                  </button>
                  <button
                    type="submit"
                    name="status"
                    value="rejected"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-crimson-700 px-4 py-2 text-xs font-semibold text-white hover:bg-crimson-800"
                  >
                    <XCircle className="h-3.5 w-3.5" /> Reject
                  </button>
                </div>
              </form>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
