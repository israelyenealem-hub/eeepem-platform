"use server";

import crypto from "crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export interface SalarySurveyState {
  error?: string;
  success?: string;
}

const SALARY_BANDS: Record<string, { min: number; max: number | null }> = {
  "UNDER_10K": { min: 0, max: 9999 },
  "10K_15K": { min: 10000, max: 15000 },
  "15K_25K": { min: 15001, max: 25000 },
  "25K_40K": { min: 25001, max: 40000 },
  "40K_60K": { min: 40001, max: 60000 },
  "60K_90K": { min: 60001, max: 90000 },
  "OVER_90K": { min: 90001, max: null },
};

const salarySchema = z.object({
  discipline_id: z.string().uuid("Select your engineering discipline."),
  employment_sector: z.string().min(2, "Select your employment sector."),
  experience_band: z.enum(["0-1", "2-4", "5-9", "10-14", "15+"]),
  job_position: z.string().trim().min(2, "Enter your job title or position.").max(120),
  salary_band_code: z.enum([
    "UNDER_10K",
    "10K_15K",
    "15K_25K",
    "25K_40K",
    "40K_60K",
    "60K_90K",
    "OVER_90K",
  ]),
  region: z.string().trim().min(2, "Select your work region."),
  benefits_summary: z.string().trim().max(300).optional().or(z.literal("")),
  fairness_rating: z.coerce.number().int().min(1).max(5),
});

export async function submitSalarySurveyAction(
  _prevState: SalarySurveyState,
  formData: FormData
): Promise<SalarySurveyState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Please sign in to submit an anonymized salary entry." };
  }

  const parsed = salarySchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid salary survey input." };
  }

  const data = parsed.data;
  const reportingPeriod = "2026-Q4";
  const salt = process.env.SALARY_HASH_SALT ?? "eeepem-anonymized-salary-v1";

  // One-way SHA-256 hash prevents duplicate submissions without storing user_id
  const submissionHash = crypto
    .createHash("sha256")
    .update(`${user.id}:${reportingPeriod}:${salt}`)
    .digest("hex");

  const band = SALARY_BANDS[data.salary_band_code];

  const { error } = await supabase.from("salary_surveys").insert({
    submission_hash: submissionHash,
    reporting_period: reportingPeriod,
    discipline_id: data.discipline_id,
    employment_sector: data.employment_sector,
    experience_band: data.experience_band,
    job_position: data.job_position,
    salary_band_code: data.salary_band_code,
    salary_band_min: band.min,
    salary_band_max: band.max,
    currency: "ETB",
    region: data.region,
    benefits_summary: data.benefits_summary || null,
    fairness_rating: data.fairness_rating,
  });

  if (error) {
    if (error.code === "23505") {
      return {
        error: `You have already submitted an anonymized salary entry for ${reportingPeriod}.`,
      };
    }
    return { error: "Submission failed: " + error.message };
  }

  revalidatePath("/salary-survey");
  return {
    success: "Thank you! Your anonymized salary data has been recorded with zero personal identifiers attached.",
  };
}
