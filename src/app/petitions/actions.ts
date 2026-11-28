"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export interface PetitionSignState {
  error?: string;
  success?: string;
}

const signSchema = z.object({
  petition_id: z.string().uuid("Invalid petition."),
  slug: z.string().min(1),
  comment: z
    .string()
    .trim()
    .max(500, "Support comment must be 500 characters or fewer.")
    .optional()
    .or(z.literal("")),
});

export async function signPetitionAction(
  _prevState: PetitionSignState,
  formData: FormData
): Promise<PetitionSignState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Please sign in to your EEEPEM account to sign this petition." };
  }

  const isEmailVerified = Boolean(user.email_confirmed_at);
  if (!isEmailVerified) {
    return {
      error: "Please verify your email address before signing. Check your inbox for the EEEPEM verification link.",
    };
  }

  const parsed = signSchema.safeParse({
    petition_id: formData.get("petition_id"),
    slug: formData.get("slug"),
    comment: formData.get("comment") ?? "",
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid submission." };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("discipline_id")
    .eq("id", user.id)
    .single();

  const { error } = await supabase.from("petition_signatures").insert({
    petition_id: parsed.data.petition_id,
    user_id: user.id,
    discipline_id: profile?.discipline_id ?? null,
    comment: parsed.data.comment || null,
    is_email_verified: true,
  });

  if (error) {
    if (error.code === "23505") {
      return { error: "You have already signed this petition." };
    }
    return { error: "Could not record signature: " + error.message };
  }

  revalidatePath("/");
  revalidatePath("/petitions");
  revalidatePath(`/petitions/${parsed.data.slug}`);

  return { success: "Thank you! Your verified signature has been officially recorded." };
}
