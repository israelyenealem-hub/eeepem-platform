import { createClient } from "@/lib/supabase/server";

export interface PublicStats {
  totalDisciplines: number;
  totalMembers: number;
  activePetitions: number;
  verifiedSignatures: number;
}

export interface DisciplineWithStats {
  id: string;
  slug: string;
  name: string;
  description: string;
  qualification_summary: string | null;
  relevant_sectors: string[];
  registered_members: number;
}

export interface PublicPetitionSummary {
  id: string;
  slug: string;
  title: string;
  summary: string;
  target_institution: string;
  status: string;
  signature_goal: number;
  opens_at: string;
  closes_at: string | null;
  verified_signatures: number;
}

export async function getPublicStats(): Promise<PublicStats> {
  const supabase = await createClient();
  const [disciplinesRes, petitionsRes] = await Promise.all([
    supabase.from("public_discipline_stats").select("registered_members"),
    supabase.from("public_petition_counts").select("verified_signatures"),
  ]);

  const disciplineRows = disciplinesRes.data ?? [];
  const petitionRows = petitionsRes.data ?? [];

  return {
    totalDisciplines: disciplineRows.length,
    totalMembers: disciplineRows.reduce((sum, r) => sum + (r.registered_members ?? 0), 0),
    activePetitions: petitionRows.length,
    verifiedSignatures: petitionRows.reduce((sum, r) => sum + (r.verified_signatures ?? 0), 0),
  };
}

export async function getActivePetitions(): Promise<PublicPetitionSummary[]> {
  const supabase = await createClient();
  const [{ data: petitions }, { data: counts }] = await Promise.all([
    supabase
      .from("petitions")
      .select("id, slug, title, summary, target_institution, status, signature_goal, opens_at, closes_at")
      .in("status", ["active", "submitted"])
      .order("created_at", { ascending: false }),
    supabase.from("public_petition_counts").select("petition_id, verified_signatures"),
  ]);

  const countMap = new Map<string, number>(
    (counts ?? []).map((c) => [c.petition_id, c.verified_signatures ?? 0])
  );

  return (petitions ?? []).map((p) => ({
    ...p,
    verified_signatures: countMap.get(p.id) ?? 0,
  }));
}

export async function getDisciplinesWithStats(): Promise<DisciplineWithStats[]> {
  const supabase = await createClient();
  const [{ data: disciplines }, { data: stats }] = await Promise.all([
    supabase
      .from("engineering_disciplines")
      .select("id, slug, name, description, qualification_summary, relevant_sectors")
      .eq("is_active", true)
      .order("name", { ascending: true }),
    supabase.from("public_discipline_stats").select("discipline_id, registered_members"),
  ]);

  const countMap = new Map<string, number>(
    (stats ?? []).map((s) => [s.discipline_id, s.registered_members ?? 0])
  );

  return (disciplines ?? []).map((d) => ({
    ...d,
    relevant_sectors: d.relevant_sectors ?? [],
    registered_members: countMap.get(d.id) ?? 0,
  }));
}

export async function getLatestAnnouncements(limit = 3) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("announcements")
    .select("id, slug, title, category, excerpt, published_at")
    .eq("is_published", true)
    .order("published_at", { ascending: false })
    .limit(limit);
  return data ?? [];
}

export async function getFeaturedPublications(limit = 3) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("publications")
    .select("id, slug, title, category, abstract, published_at")
    .eq("is_published", true)
    .order("published_at", { ascending: false })
    .limit(limit);
  return data ?? [];
}
