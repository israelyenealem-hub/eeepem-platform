import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOutAction } from "@/app/auth/actions";

export default async function MemberProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*, engineering_disciplines(name), universities(name)")
    .eq("id", user.id)
    .single();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Member Profile</h1>
          <p className="mt-1 text-sm text-slate-600">Signed in as <strong>{user.email}</strong></p>
        </div>
        <form action={signOutAction}>
          <button type="submit" className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Sign Out
          </button>
        </form>
      </div>

      {profile ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Engineering Credentials</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="text-slate-500">Full Name</dt><dd className="font-medium text-navy-900">{profile.full_name}</dd></div>
              <div><dt className="text-slate-500">Discipline</dt><dd className="font-medium text-navy-900">{profile.engineering_disciplines?.name ?? "Not specified"}</dd></div>
              <div><dt className="text-slate-500">Exact Degree Title</dt><dd className="font-medium text-navy-900">{profile.exact_degree_title ?? "Not specified"}</dd></div>
              <div><dt className="text-slate-500">University & Graduation</dt><dd className="font-medium text-navy-900">{profile.universities?.name ?? "Not specified"} ({profile.graduation_year ?? "—"})</dd></div>
            </dl>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Employment & Location</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="text-slate-500">Employment Status</dt><dd className="font-medium text-navy-900">{profile.employment_status ?? "Not specified"}</dd></div>
              <div><dt className="text-slate-500">Location</dt><dd className="font-medium text-navy-900">{profile.city}, {profile.region}</dd></div>
              <div><dt className="text-slate-500">Experience</dt><dd className="font-medium text-navy-900">{profile.years_experience ?? 0} years</dd></div>
              <div><dt className="text-slate-500">Email Verification</dt><dd className="font-medium text-equity-700">{user.email_confirmed_at ? "Verified" : "Pending Verification"}</dd></div>
            </dl>
          </div>
        </div>
      ) : (
        <p className="mt-6 text-sm text-slate-600">Profile record not found.</p>
      )}

      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/petitions" className="rounded-lg bg-equity-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-equity-600">Sign Active Petitions</Link>
        <Link href="/surveys" className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50">Take Employment Survey</Link>
      </div>
    </div>
  );
}
