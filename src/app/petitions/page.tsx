import Link from "next/link";
import { ArrowRight, FileSignature } from "lucide-react";
import { getActivePetitions } from "@/lib/data/public";
import { formatCount, formatEthiopiaDate } from "@/lib/utils/formatters";

export const revalidate = 60;

export default async function PetitionsPage() {
  const petitions = await getActivePetitions();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-equity-700">
          Collective Advocacy
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900 sm:text-4xl">
          Active Engineering Petitions
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          Every signature is authenticated through a verified EEEPEM engineer account to ensure institutional credibility when submitted to public bodies and employers.
        </p>
      </div>

      {petitions.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
          No active petitions at the moment.
        </div>
      ) : (
        <div className="mt-10 space-y-6">
          {petitions.map((petition) => {
            const pct = Math.min(
              100,
              Math.round((petition.verified_signatures / petition.signature_goal) * 100)
            );
            return (
              <article
                key={petition.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-equity-50 px-3 py-1 text-xs font-semibold uppercase text-equity-700 ring-1 ring-equity-100">
                    {petition.status}
                  </span>
                  <span className="text-xs text-slate-500">
                    Opened {formatEthiopiaDate(petition.opens_at)}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-bold text-navy-900 sm:text-2xl">
                  <Link href={`/petitions/${petition.slug}`} className="hover:text-equity-700">
                    {petition.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {petition.summary}
                </p>

                <p className="mt-3 text-xs text-slate-500">
                  <strong className="text-navy-900">Target Institutions:</strong>{" "}
                  {petition.target_institution}
                </p>

                <div className="mt-6 max-w-xl">
                  <div className="flex items-center justify-between text-sm font-medium">
                    <span className="text-navy-900">
                      {formatCount(petition.verified_signatures)} verified signatures
                    </span>
                    <span className="text-slate-500">
                      Goal: {formatCount(petition.signature_goal)} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-equity-600 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <Link
                    href={`/petitions/${petition.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
                  >
                    <FileSignature className="h-4 w-4" />
                    Read Full Petition & Sign
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
