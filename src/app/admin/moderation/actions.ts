"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const moderateSchema = z.object({
  report_id: z.string().uuid(),
  status: z.enum(["verified", "rejected"]),
  moderator_notes: z.string().trim().max(1000).optional().or(z.literal("")),
});

export async function moderateVacancyReportAction(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Unauthorized");

  const { data: admin } = await supabase
    .from("admin_users")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!admin) throw new Error("Forbidden: Admin access required.");

  const parsed = moderateSchema.safeParse({
    report_id: formData.get("report_id"),
    status: formData.get("status"),
    moderator_notes: formData.get("moderator_notes") ?? "",
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Invalid input.");
  }

  const { error } = await supabase
    .from("vacancy_reports")
    .update({
      status: parsed.data.status,
      moderator_notes: parsed.data.moderator_notes || null,
      reviewed_by: user.id,
      reviewed_at: new Date().toISOString(),
    })
    .eq("id", parsed.data.report_id);

  if (error) {
    throw new Error("Failed to update report: " + error.message);
  }

  revalidatePath("/admin/moderation");
  revalidatePath("/report-exclusion");
}
