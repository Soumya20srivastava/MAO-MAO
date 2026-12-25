export type PlantSource = { publisher: string; title: string; url: string; accessedOn?: string };
export type PlantClaim = {
  kind: "traditional_use" | "research_finding" | "safety" | "interaction" | "taxonomy" | "ecology";
  evidence: "traditional_use" | "preliminary_evidence" | "established_evidence" | "not_rated";
  statement: string;
  preparation?: string;
  population?: string;
  source: PlantSource;
};
export type Plant = {
  dbId?: string;
  slug: string;
  name: string;
  scientificName: string;
  family: string;
  group: string;
  color: string;
  icon: string;
  summary: string;
  reviewed: boolean;
  claims: PlantClaim[];
};

const nccih = (title: string, path: string): PlantSource => ({
  publisher: "National Center for Complementary and Integrative Health (NCCIH)",
  title,
  url: `https://www.nccih.nih.gov/health/${path}`,
});

export const localPlants: Plant[] = [
  {
    slug: "ginger", name: "Ginger", scientificName: "Zingiber officinale", family: "Zingiberaceae",
    group: "Root & rhizome", color: "red", icon: "✿",
    summary: "A source-linked profile of the rhizome used in food and health products.",
    reviewed: true,
    claims: [
      { kind: "taxonomy", evidence: "not_rated", statement: "NCCIH lists Zingiber officinale as the Latin name for ginger.", source: nccih("Ginger: Usefulness and Safety", "ginger") },
      { kind: "research_finding", evidence: "preliminary_evidence", statement: "NCCIH reports ginger may help with pregnancy-related nausea and vomiting; findings differ for other forms of nausea and products.", preparation: "Studies commonly evaluated dietary supplements.", source: nccih("Ginger: Usefulness and Safety", "ginger") },
      { kind: "safety", evidence: "not_rated", statement: "Reported oral side effects include abdominal discomfort, heartburn, diarrhea, and mouth or throat irritation. Discuss herbal products with a health care provider if you take medicines.", source: nccih("Ginger: Usefulness and Safety", "ginger") },
    ],
  },
  {
    slug: "chamomile", name: "Chamomile", scientificName: "Matricaria recutita", family: "Asteraceae",
    group: "Flowering", color: "green", icon: "✿",
    summary: "German chamomile, with evidence and cautions kept in separate notes.",
    reviewed: true,
    claims: [
      { kind: "taxonomy", evidence: "not_rated", statement: "This profile follows NCCIH's German chamomile sheet; it lists Matricaria recutita among its Latin names and distinguishes Roman from German chamomile.", source: nccih("Chamomile: Usefulness and Safety", "chamomile") },
      { kind: "research_finding", evidence: "not_rated", statement: "NCCIH says research has not produced sufficient reliable evidence to rate chamomile's clinical usefulness for most conditions. Some preliminary findings are described in the source.", source: nccih("Chamomile: Usefulness and Safety", "chamomile") },
      { kind: "safety", evidence: "not_rated", statement: "NCCIH notes possible allergic reactions, including for people allergic to ragweed and related plants, and reports or theoretical medication interactions. Consult the current fact sheet for detail.", source: nccih("Chamomile: Usefulness and Safety", "chamomile") },
    ],
  },
  {
    slug: "turmeric", name: "Turmeric", scientificName: "Curcuma longa", family: "Zingiberaceae",
    group: "Root & rhizome", color: "gold", icon: "✺",
    summary: "Evidence and cautions may differ by turmeric or curcumin formulation.",
    reviewed: true,
    claims: [
      { kind: "taxonomy", evidence: "not_rated", statement: "NCCIH reviews turmeric and curcumin products under its turmeric fact sheet.", source: nccih("Turmeric: Usefulness and Safety", "turmeric") },
      { kind: "research_finding", evidence: "not_rated", statement: "NCCIH reviews studies across different health conditions; consult its current fact sheet for the evidence quality and limits for each one.", source: nccih("Turmeric: Usefulness and Safety", "turmeric") },
      { kind: "safety", evidence: "not_rated", statement: "NCCIH reports stomach-related side effects and liver injury reports for some formulations designed to increase bioavailability. See the source for pregnancy and breastfeeding cautions.", source: nccih("Turmeric: Usefulness and Safety", "turmeric") },
    ],
  },
  ...([
    ["lavender", "Lavender", "Lavandula angustifolia", "Lamiaceae", "Flowering", "rose", "❀"],
    ["aloe-vera", "Aloe vera", "Aloe vera", "Asphodelaceae", "Kitchen", "green", "♧"],
    ["peppermint", "Peppermint", "Mentha × piperita", "Lamiaceae", "Kitchen", "green", "♧"],
    ["asian-ginseng", "Asian ginseng", "Panax ginseng", "Araliaceae", "Root & rhizome", "gold", "✺"],
    ["rosemary", "Rosemary", "Salvia rosmarinus", "Lamiaceae", "Kitchen", "rose", "♧"],
  ] as const).map(([slug, name, scientificName, family, group, color, icon]) => ({
    slug, name, scientificName, family, group, color, icon,
    summary: "Catalog preview. This profile needs a species-specific source review before publishing evidence or safety notes.",
    reviewed: false,
    claims: [{
      kind: "taxonomy" as const, evidence: "not_rated" as const,
      statement: "This is a browse-only preview entry. Its taxonomy, common names, evidence, and safety details must be checked against a named source before publication.",
      source: { publisher: "Maomao editorial review", title: "Source verification pending", url: "/about#sources" },
    }],
  })),
];

export function findLocalPlant(slug: string) {
  return localPlants.find((plant) => plant.slug === slug);
}
