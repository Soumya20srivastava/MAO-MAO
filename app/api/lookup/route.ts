/**
 * GET /api/lookup?q=ashwagandha
 *
 * Name lookup for a herb the cabinet does not hold yet.
 *
 * 1. Look in our own taxa table first (scientific name, family, common names).
 * 2. If nothing matches, ask GBIF's species search, a public, keyless
 *    taxonomic backbone, so a real herb returns taxonomy instead of a dead end.
 *
 * This returns taxonomy only. Claims, evidence and safety are source-linked
 * fields, so they still have to be written into the database by hand.
 */
import { NextResponse } from "next/server";
import { createSupabaseServerClient, supabaseConfigured } from "@/lib/supabase/server";

export interface LocalMatch {
  slug: string;
  name: string;
  scientific_name: string;
  family: string;
}

export interface LookupCandidate {
  scientific_name: string;
  common_names: string[];
  family: string;
  genus: string;
  rank: string;
  taxonomic_status: string;
  gbif_key: number | null;
}

export interface LookupResponse {
  query: string;
  local: LocalMatch[];
  external: LookupCandidate[];
  /** Set when the external lookup itself failed (network, timeout, GBIF 5xx). */
  external_error?: string;
}

export const dynamic = "force-dynamic";

const GBIF_SEARCH = "https://api.gbif.org/v1/species/search";
const GBIF_TIMEOUT_MS = 6000;

/** Keep only characters that are safe inside a PostgREST ilike pattern. */
function safeTerm(q: string) {
  return q.replace(/[^a-zA-Z\s'-]/g, " ").replace(/\s+/g, " ").trim();
}

type TaxonRow = {
  slug: string;
  scientific_name: string;
  family: string | null;
  common_names?: { name: string; preferred: boolean }[];
};

async function searchLocal(q: string): Promise<LocalMatch[]> {
  if (!supabaseConfigured()) return [];

  const supabase = await createSupabaseServerClient();
  const pattern = `%${q}%`;

  const [byTaxon, byCommonName] = await Promise.all([
    supabase
      .from("taxa")
      .select("slug, scientific_name, family, common_names(name, preferred)")
      .or(`scientific_name.ilike.${pattern},family.ilike.${pattern}`)
      .limit(5),
    supabase
      .from("common_names")
      .select("name, taxon_id, taxa(slug, scientific_name, family)")
      .ilike("name", pattern)
      .limit(5),
  ]);

  if (byTaxon.error) console.error("[/api/lookup] taxa error:", byTaxon.error.message);
  if (byCommonName.error) console.error("[/api/lookup] common_names error:", byCommonName.error.message);

  const found = new Map<string, LocalMatch>();

  for (const row of (byTaxon.data ?? []) as TaxonRow[]) {
    const common = row.common_names?.find((n) => n.preferred)?.name ?? row.common_names?.[0]?.name ?? row.scientific_name;
    found.set(row.slug, {
      slug: row.slug,
      name: common,
      scientific_name: row.scientific_name,
      family: row.family ?? "",
    });
  }

  for (const row of (byCommonName.data ?? []) as unknown as {
    name: string;
    taxa: { slug: string; scientific_name: string; family: string | null } | null;
  }[]) {
    if (!row.taxa || found.has(row.taxa.slug)) continue;
    found.set(row.taxa.slug, {
      slug: row.taxa.slug,
      name: row.name,
      scientific_name: row.taxa.scientific_name,
      family: row.taxa.family ?? "",
    });
  }

  return [...found.values()].slice(0, 5);
}

interface GbifResult {
  key?: number;
  scientificName?: string;
  canonicalName?: string;
  family?: string;
  genus?: string;
  rank?: string;
  taxonomicStatus?: string;
  vernacularNames?: Array<{ vernacularName?: string }>;
}

async function searchGbif(q: string, field: "VERNACULAR" | "SCIENTIFIC") {
  const url = `${GBIF_SEARCH}?q=${encodeURIComponent(q)}&qField=${field}&rank=SPECIES&limit=5`;
  const res = await fetch(url, {
    signal: AbortSignal.timeout(GBIF_TIMEOUT_MS),
    headers: { accept: "application/json" },
    // Taxonomy moves slowly; cache the GBIF answer instead of calling it per keystroke.
    cache: "force-cache",
  });
  if (!res.ok) throw new Error(`GBIF responded with ${res.status}`);
  const data = (await res.json()) as { results?: GbifResult[] };
  return data.results ?? [];
}

export async function GET(request: Request) {
  const raw = (new URL(request.url).searchParams.get("q") ?? "").trim();
  const q = safeTerm(raw);

  if (q.length < 3) {
    return NextResponse.json(
      { query: raw, local: [], external: [], external_error: "Query too short." },
      { status: 400 }
    );
  }

  // 1. Our own table first: a curated record beats a taxonomic guess.
  const local = await searchLocal(q);
  if (local.length > 0) {
    return NextResponse.json({ query: raw, local, external: [] });
  }

  // 2. Nothing local. Try GBIF by common name, then by scientific name.
  try {
    let rows = await searchGbif(q, "VERNACULAR");
    if (rows.length === 0) rows = await searchGbif(q, "SCIENTIFIC");

    // GBIF returns the same species once per contributing backbone; keep one.
    const seen = new Set<string>();
    const external: LookupCandidate[] = [];
    for (const row of rows) {
      const name = row.canonicalName ?? row.scientificName;
      if (!name || seen.has(name)) continue;
      seen.add(name);
      external.push({
        scientific_name: row.scientificName ?? name,
        common_names: (row.vernacularNames ?? [])
          .map((v) => v.vernacularName)
          .filter((v): v is string => Boolean(v))
          .slice(0, 4),
        family: row.family ?? "",
        genus: row.genus ?? "",
        rank: row.rank ?? "",
        taxonomic_status: row.taxonomicStatus ?? "",
        gbif_key: row.key ?? null,
      });
      if (external.length === 5) break;
    }

    return NextResponse.json({ query: raw, local: [], external });
  } catch (err) {
    console.error("[/api/lookup] GBIF error:", err);
    return NextResponse.json({
      query: raw,
      local: [],
      external: [],
      external_error: "Could not reach the taxonomy service.",
    });
  }
}
