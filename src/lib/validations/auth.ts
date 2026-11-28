import { z } from "zod";

export const registerSchema = z.object({
  full_name: z.string().trim().min(3, "Full name must be at least 3 characters"),
  email: z.string().trim().email("Enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Za-z]/, "Password must include at least one letter")
    .regex(/[0-9]/, "Password must include at least one number"),
  phone: z.string().trim().max(25).optional().or(z.literal("")),
  gender: z.enum(["female", "male", "prefer_not_to_say"]).optional().or(z.literal("")),
  discipline_id: z.string().uuid("Select your engineering discipline"),
  exact_degree_title: z.string().trim().min(2, "Enter your exact degree title"),
  university_id: z.string().uuid("Select your university"),
  graduation_year: z.coerce.number().int().min(1950, "Enter a valid year").max(2035, "Enter a valid year"),
  employment_status: z.enum([
    "employed_in_field",
    "employed_outside_field",
    "underemployed",
    "unemployed_seeking",
    "self_employed",
    "graduate_student",
    "other",
  ]),
  employment_sector: z
    .enum([
      "public_government",
      "private_contractor",
      "private_consultant",
      "ngo_international",
      "academia_research",
      "manufacturing_industry",
      "tech_telecom",
      "self_employed",
      "other",
    ])
    .optional()
    .or(z.literal("")),
  region: z.string().trim().min(2, "Select your region"),
  city: z.string().trim().min(2, "Enter your city"),
  years_experience: z.coerce.number().min(0).max(60),
  data_consent_given: z
    .string()
    .refine((val) => val === "on", "You must consent to EEEPEM personal data processing to register."),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});
