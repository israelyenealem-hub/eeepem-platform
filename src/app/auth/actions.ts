"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { loginSchema, registerSchema } from "@/lib/validations/auth";

export interface AuthActionState {
  error?: string;
  success?: string;
}

export async function signUpAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const raw = Object.fromEntries(formData.entries());
  const parsed = registerSchema.safeParse(raw);

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid form input." };
  }

  const data = parsed.data;
  const supabase = await createClient();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: data.email,
    password: data.password,
    options: {
      emailRedirectTo: `${siteUrl}/auth/callback`,
      data: { full_name: data.full_name },
    },
  });

  if (authError) return { error: authError.message };
  if (!authData.user) return { error: "Account could not be created. Please try again." };

  const { error: profileError } = await supabase.from("profiles").insert({
    id: authData.user.id,
    full_name: data.full_name,
    email: data.email,
    phone: data.phone || null,
    gender: data.gender || null,
    discipline_id: data.discipline_id,
    exact_degree_title: data.exact_degree_title,
    university_id: data.university_id,
    graduation_year: data.graduation_year,
    employment_status: data.employment_status,
    employment_sector: data.employment_sector || null,
    region: data.region,
    city: data.city,
    years_experience: data.years_experience,
    data_consent_given: true,
    data_consent_at: new Date().toISOString(),
  });

  if (profileError) {
    return { error: "Account created, but profile setup failed: " + profileError.message };
  }

  return {
    success: "Registration successful! Check your email inbox and click the verification link before signing petitions.",
  };
}

export async function signInAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid credentials." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    return { error: "Invalid email or password, or email not yet verified." };
  }

  revalidatePath("/", "layout");
  redirect("/member/profile");
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}

export async function requestPasswordResetAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "").trim();
  if (!email) return { error: "Please enter your email address." };

  const supabase = await createClient();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl}/auth/callback?next=/member/profile`,
  });

  if (error) return { error: error.message };
  return { success: "If an account exists for that email, a password reset link has been sent." };
}
