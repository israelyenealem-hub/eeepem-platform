import { createClient } from "@/lib/supabase/server";
import { RegisterForm } from "./RegisterForm";

export default async function RegisterPage() {
  const supabase = await createClient();
  const [{ data: disciplines }, { data: universities }] = await Promise.all([
    supabase.from("engineering_disciplines").select("id, name").eq("is_active", true).order("name"),
    supabase.from("universities").select("id, name").eq("is_active", true).order("name"),
  ]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-2xl font-bold text-navy-900 sm:text-3xl">Join the EEEPEM Movement</h1>
        <p className="mt-2 text-sm text-slate-600">
          Register as an Ethiopian engineering graduate or professional to sign petitions, participate in employment research, and report recruitment exclusion.
        </p>
        <RegisterForm disciplines={disciplines ?? []} universities={universities ?? []} />
      </div>
    </div>
  );
}
