import { localPlants, type Plant } from "@/lib/catalog";
import { createSupabaseServerClient, supabaseConfigured } from "@/lib/supabase/server";

type DbSource = { publisher: string; title: string; source_url: string };
type DbClaim = {
  kind: Plant["claims"][number]["kind"];
  evidence: Plant["claims"][number]["evidence"];
  statement: string;
  preparation?: string | null;
  population?: string | null;
  sources?: DbSource | DbSource[] | null;
};
type DbTaxon = {
  id: string; slug: string; scientific_name: string; family: string | null; genus: string | null; collection?: string | null;
  taxonomic_status: string; common_names: { name: string; preferred: boolean }[];
  claims: DbClaim[];
};

function mapTaxon(row: DbTaxon): Plant {
  const claims = (row.claims ?? []).map((claim) => {
    const source = Array.isArray(claim.sources) ? claim.sources[0] : claim.sources;
    return {
      kind: claim.kind, evidence: claim.evidence, statement: claim.statement,
      preparation: claim.preparation ?? undefined, population: claim.population ?? undefined,
      source: source
        ? { publisher: source.publisher, title: source.title, url: source.source_url }
        : { publisher: "Source record missing", title: "Needs review", url: "/about#sources" },
    };
  });
  const common = row.common_names?.find((name) => name.preferred)?.name ?? row.common_names?.[0]?.name;
  return {
    dbId: row.id, slug: row.slug, name: common ?? row.scientific_name, scientificName: row.scientific_name,
    family: row.family ?? "Family not recorded", group: row.collection ?? "Unsorted",
    color: "green", icon: "✿", summary: claims[0]?.statement ?? "Taxon profile; source notes are being reviewed.",
    reviewed: claims.some((claim) => claim.kind !== "taxonomy"),
    claims,
  };
}

export async function getPlants(): Promise<Plant[]> {
  if (!supabaseConfigured()) return localPlants;
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.from("taxa")
      .select("id,slug,scientific_name,family,genus,collection,taxonomic_status,common_names(name,preferred),claims(kind,evidence,statement,preparation,population,sources(publisher,title,source_url))")
      .order("scientific_name");
    if (error || !data?.length) return localPlants;
    return (data as unknown as DbTaxon[]).map(mapTaxon);
  } catch {
    return localPlants;
  }
}

export async function getPlant(slug: string): Promise<Plant | undefined> {
  const live = await getPlants();
  return live.find((plant) => plant.slug === slug) ?? localPlants.find((plant) => plant.slug === slug);
}
