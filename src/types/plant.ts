// Mirrors the Supabase schema exactly — Stage 4 is a drop-in swap.

export type EvidenceLevel =
  | "traditional_use"
  | "preliminary_evidence"
  | "established_evidence";

export interface PlantPart {
  id: string;
  part_name: string;
  description: string;
}

export interface PlantUse {
  id: string;
  category: string;
  description: string;
  evidence_level: EvidenceLevel;
}

export interface PlantSafety {
  id: string;
  warning: string | null;
  interaction: string | null;
  contraindication: string | null;
}

export interface PlantProperty {
  id: string;
  property: string;
  description: string;
  evidence_level: EvidenceLevel;
}

export interface PlantSource {
  id: string;
  source_name: string;
  source_url: string;
  source_type: "database" | "journal" | "review" | "book";
  publication_date: string | null;
}

export interface Plant {
  id: string;
  slug: string;
  scientific_name: string;
  common_name: string;
  family: string;
  genus: string;
  description: string;
  image_url: string | null;
  habitat: string;
  tags: string[];
  parts: PlantPart[];
  uses: PlantUse[];
  safety: PlantSafety[];
  properties: PlantProperty[];
  sources: PlantSource[];
}

/** Lightweight card used in grid/search */
export interface PlantSummary {
  id: string;
  slug: string;
  scientific_name: string;
  common_name: string;
  family: string;
  description: string;
  image_url: string | null;
  tags: string[];
  primaryUseCategory: string;
}
