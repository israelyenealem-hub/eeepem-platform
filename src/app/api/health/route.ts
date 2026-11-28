import { NextResponse } from "next/server";

export async function GET() {
  const hasSupabaseUrl = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const hasAnonKey = Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  const hasServiceKey = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

  return NextResponse.json({
    service: "eeepem-platform",
    phase: "Phase 1 - Foundation",
    status: hasSupabaseUrl && hasAnonKey ? "ready_for_phase_2" : "env_pending",
    timestamp: new Date().toISOString(),
    environment: {
      supabaseUrlConfigured: hasSupabaseUrl,
      supabaseAnonKeyConfigured: hasAnonKey,
      supabaseServiceRoleConfigured: hasServiceKey,
    },
  });
}
