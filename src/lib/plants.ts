/**
 * Plant data access layer.
 *
 * Stage 3–4: returns mock data when Supabase env vars are absent.
 * Stage 5+:  queries Supabase when env vars are present.
 *
 * All functions are server-side only (called from Server Components / Route Handlers).
 * They use the anon key + RLS for reads — no service-role key needed here.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Plant, PlantSummary } from "@/types/plant";
import { PLANTS, PLANTS_BY_SLUG } from "@/data/plants";

// ── Determine if Supabase is configured ──────────────────────
function isSupabaseConfigured() {
  return !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

// ── Supabase read client (anon key, respects RLS) ────────────
function getReadClient() {
  const cookieStore = cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get: (name) => cookieStore.get(name)?.value,
        set: () => {},
        remove: () => {},
      },
    }
  );
}

// ── Helper: shape a Supabase plant row into our Plant type ───
function shapePlant(row: any): Plant {
  return {
    id: row.id,
    slug: row.slug,
    scientific_name: row.scientific_name,
    common_name: row.common_name,
    family: row.family,
    genus: row.genus,
    description: row.description,
    image_url: row.image_url ?? null,
    habitat: row.habitat,
    tags: (row.plant_tags ?? []).map((pt: any) => pt.tags?.name).filter(Boolean),
    parts: row.plant_parts ?? [],
    uses: row.plant_uses ?? [],
    safety: row.plant_safety ?? [],
    properties: row.plant_properties ?? [],
    sources: row.sources ?? [],
  };
}

// ════════════════════════════════════════════════════════════
// Public API
// ════════════════════════════════════════════════════════════

/**
 * Get all plants as summaries (used in the herbarium grid).
 * Falls back to mock data if Supabase is not configured.
 */
export async function getAllPlants(): Promise<PlantSummary[]> {
  if (!isSupabaseConfigured()) {
    // Mock fallback (Stage 3 behaviour)
    return PLANTS.map((p) => ({
      id: p.id,
      slug: p.slug,
      scientific_name: p.scientific_name,
      common_name: p.common_name,
      family: p.family,
      description: p.description,
      image_url: p.image_url,
      tags: p.tags,
      primaryUseCategory: p.uses[0]?.category ?? "",
    }));
  }

  const supabase = getReadClient();
  const { data, error } = await supabase
    .from("plants")
    .select(`
      id, slug, scientific_name, common_name, family, description, image_url,
      plant_tags ( tags ( name ) ),
      plant_uses ( category, evidence_level )
    `)
    .order("common_name");

  if (error) {
    console.error("[getAllPlants] Supabase error:", error.message);
    // Degrade gracefully to mock data
    return getAllPlants();
  }

  return (data ?? []).map((row: any) => {
    const topUse = [...(row.plant_uses ?? [])].sort((a: any, b: any) => {
      const order: Record<string, number> = {
        established_evidence: 0,
        preliminary_evidence: 1,
        traditional_use: 2,
      };
      return (order[a.evidence_level] ?? 3) - (order[b.evidence_level] ?? 3);
    })[0];

    return {
      id: row.id,
      slug: row.slug,
      scientific_name: row.scientific_name,
      common_name: row.common_name,
      family: row.family,
      description: row.description,
      image_url: row.image_url ?? null,
      tags: (row.plant_tags ?? []).map((pt: any) => pt.tags?.name).filter(Boolean),
      primaryUseCategory: topUse?.category ?? "",
    };
  });
}

/**
 * Get a single plant's full profile by slug.
 * Falls back to mock data if Supabase is not configured.
 */
export async function getPlantBySlug(slug: string): Promise<Plant | null> {
  if (!isSupabaseConfigured()) {
    return PLANTS_BY_SLUG[slug] ?? null;
  }

  const supabase = getReadClient();
  const { data, error } = await supabase
    .from("plants")
    .select(`
      id, slug, scientific_name, common_name, family, genus,
      description, image_url, habitat,
      plant_parts ( id, part_name, description ),
      plant_uses ( id, category, description, evidence_level ),
      plant_safety ( id, warning, interaction, contraindication ),
      plant_properties ( id, property, description, evidence_level ),
      sources ( id, source_name, source_url, source_type, publication_date ),
      plant_tags ( tags ( name ) )
    `)
    .eq("slug", slug)
    .single();

  if (error || !data) {
    console.error("[getPlantBySlug] Supabase error:", error?.message);
    return PLANTS_BY_SLUG[slug] ?? null;
  }

  return shapePlant(data);
}

/**
 * Full-text + tag search (Stage 5).
 * Falls back to in-memory filtering on mock data if Supabase is not configured.
 */
export async function searchPlants(params: {
  query?: string;
  tag?: string;
}): Promise<PlantSummary[]> {
  const { query = "", tag } = params;

  if (!isSupabaseConfigured()) {
    const q = query.toLowerCase().trim();
    return PLANTS.filter((p) => {
      const matchesTag = !tag || p.tags.includes(tag);
      const matchesQuery =
        !q ||
        p.common_name.toLowerCase().includes(q) ||
        p.scientific_name.toLowerCase().includes(q) ||
        p.family.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTag && matchesQuery;
    }).map((p) => ({
      id: p.id,
      slug: p.slug,
      scientific_name: p.scientific_name,
      common_name: p.common_name,
      family: p.family,
      description: p.description,
      image_url: p.image_url,
      tags: p.tags,
      primaryUseCategory: p.uses[0]?.category ?? "",
    }));
  }

  const supabase = getReadClient();

  let queryBuilder = supabase
    .from("plants")
    .select(`
      id, slug, scientific_name, common_name, family, description, image_url,
      plant_tags ( tags ( name ) ),
      plant_uses ( category, evidence_level )
    `);

  // Full-text search
  if (query.trim()) {
    queryBuilder = queryBuilder.textSearch(
      "fts",
      query.trim(),
      { type: "websearch", config: "english" }
    );
  }

  const { data, error } = await queryBuilder.order("common_name");

  if (error) {
    console.error("[searchPlants] Supabase error:", error.message);
    return searchPlants({ query, tag }); // fall back to mock
  }

  let results = (data ?? []).map((row: any) => {
    const topUse = [...(row.plant_uses ?? [])].sort((a: any, b: any) => {
      const order: Record<string, number> = {
        established_evidence: 0,
        preliminary_evidence: 1,
        traditional_use: 2,
      };
      return (order[a.evidence_level] ?? 3) - (order[b.evidence_level] ?? 3);
    })[0];

    return {
      id: row.id,
      slug: row.slug,
      scientific_name: row.scientific_name,
      common_name: row.common_name,
      family: row.family,
      description: row.description,
      image_url: row.image_url ?? null,
      tags: (row.plant_tags ?? []).map((pt: any) => pt.tags?.name).filter(Boolean),
      primaryUseCategory: topUse?.category ?? "",
    } as PlantSummary;
  });

  // Client-side tag filter (Supabase many-to-many tag filter is verbose; easier post-filter)
  if (tag) {
    results = results.filter((p) => p.tags.includes(tag));
  }

  return results;
}

/**
 * Get all distinct tags from DB (Stage 5).
 * Falls back to mock tags.
 */
export async function getAllTags(): Promise<string[]> {
  if (!isSupabaseConfigured()) {
    const { ALL_TAGS } = await import("@/data/plants");
    return ALL_TAGS;
  }

  const supabase = getReadClient();
  const { data, error } = await supabase
    .from("tags")
    .select("name")
    .order("name");

  if (error) {
    console.error("[getAllTags] Supabase error:", error.message);
    const { ALL_TAGS } = await import("@/data/plants");
    return ALL_TAGS;
  }

  return (data ?? []).map((t: any) => t.name);
}
