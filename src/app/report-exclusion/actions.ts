"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export interface VacancyReportState {
  error?: string;
  success?: string;
}

const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
];
const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

const vacancyReportSchema = z.object({
  employer_name: z.string().trim().min(2, "Enter the employer or institution name.").max(150),
  vacancy_title: z.string().trim().min(3, "Enter the advertised vacancy title.").max(150),
  vacancy_reference: z.string().trim().max(100).optional().or(z.literal("")),
  publication_date: z.string().trim().optional().or(z.literal("")),
  required_qualification: z
    .string()
    .trim()
    .min(3, "Enter the qualification listed in the vacancy.")
    .max(200),
  excluded_discipline_id: z.string().uuid("Select the excluded engineering discipline."),
  reporter_discipline_id: z.string().uuid("Select your engineering discipline."),
  explanation: z
    .string()
    .trim()
    .min(20, "Please explain why the exclusion is unjustified (at least 20 characters).")
    .max(2000),
  vacancy_url: z
    .string()
    .trim()
    .url("Enter a valid URL (including https://).")
    .optional()
    .or(z.literal("")),
});

export async function submitVacancyReportAction(
  _prevState: VacancyReportState,
  formData: FormData
): Promise<VacancyReportState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Please sign in to submit a vacancy exclusion report." };
  }

  const parsed = vacancyReportSchema.safeParse({
    employer_name: formData.get("employer_name"),
    vacancy_title: formData.get("vacancy_title"),
    vacancy_reference: formData.get("vacancy_reference") ?? "",
    publication_date: formData.get("publication_date") ?? "",
    required_qualification: formData.get("required_qualification"),
    excluded_discipline_id: formData.get("excluded_discipline_id"),
    reporter_discipline_id: formData.get("reporter_discipline_id"),
    explanation: formData.get("explanation"),
    vacancy_url: formData.get("vacancy_url") ?? "",
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid report submission." };
  }

  const file = formData.get("evidence_file") as File | null;
  const hasFile = Boolean(file && file.size > 0);

  if (hasFile && file) {
    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      return { error: "Evidence file must be a PDF, PNG, JPEG, or WebP image." };
    }
    if (file.size > MAX_FILE_BYTES) {
      return { error: "Evidence file must be 10 MB or smaller." };
    }
  }

  const data = parsed.data;
  const { data: report, error: reportError } = await supabase
    .from("vacancy_reports")
    .insert({
      reporter_id: user.id,
      employer_name: data.employer_name,
      vacancy_title: data.vacancy_title,
      vacancy_reference: data.vacancy_reference || null,
      publication_date: data.publication_date || null,
      required_qualification: data.required_qualification,
      excluded_discipline_id: data.excluded_discipline_id,
      reporter_discipline_id: data.reporter_discipline_id,
      explanation: data.explanation,
      vacancy_url: data.vacancy_url || null,
      status: "pending",
    })
    .select("id")
    .single();

  if (reportError || !report) {
    return { error: "Could not submit report: " + (reportError?.message ?? "Unknown error") };
  }

  if (hasFile && file) {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const storagePath = `${user.id}/${report.id}/${Date.now()}-${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from("evidence-documents")
      .upload(storagePath, file, { contentType: file.type, upsert: false });

    if (uploadError) {
      return {
        error: "Report saved, but evidence upload failed: " + uploadError.message,
      };
    }

    const { error: docError } = await supabase.from("evidence_documents").insert({
      uploaded_by: user.id,
      vacancy_report_id: report.id,
      storage_path: storagePath,
      file_name: file.name,
      mime_type: file.type,
      file_size_bytes: file.size,
      verification_status: "pending",
    });

    if (docError) {
      return {
        error: "File uploaded, but metadata registration failed: " + docError.message,
      };
    }
  }

  revalidatePath("/report-exclusion");
  return {
    success: "Vacancy exclusion report submitted! Our moderation team will review and verify your evidence.",
  };
}
