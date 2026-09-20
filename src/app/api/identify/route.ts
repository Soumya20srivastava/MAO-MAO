/**
 * POST /api/identify
 *
 * Accepts a multipart/form-data image upload.
 * Forwards it to PlantNet API (server-side — key never exposed to browser).
 * Returns candidate species with confidence scores + matched DB plant if found.
 *
 * Architecture (per master prompt §2):
 *   image upload → PlantNet → candidate species
 *   → match scientific_name against DB → return plant profile or "no match"
 */
import { NextRequest, NextResponse } from "next/server";
import { getPlantBySlug } from "@/lib/plants";
import { PLANTS } from "@/data/plants";

// ── Types ────────────────────────────────────────────────────
export interface PlantNetResult {
  score: number;
  species: {
    scientificNameWithoutAuthor: string;
    commonNames: string[];
    family: { scientificNameWithoutAuthor: string };
    genus: { scientificNameWithoutAuthor: string };
  };
  images: Array<{ url: { m: string } }>;
}

export interface IdentifyResponse {
  results: PlantNetResult[];
  /** Best match found in our DB (if confidence ≥ threshold) */
  matchedPlant: {
    slug: string;
    common_name: string;
    scientific_name: string;
    score: number;
  } | null;
  /** True when PlantNet returned results but none matched our DB */
  identified: boolean;
  error?: string;
}

// ── Config ───────────────────────────────────────────────────
const PLANTNET_BASE = "https://my-api.plantnet.org/v2/identify/all";
const MATCH_THRESHOLD = 0.05;     // 5% — minimum to attempt DB lookup

// ── Normalise scientific name for matching ───────────────────
function normalise(name: string) {
  return name.toLowerCase().trim().split(/\s+/).slice(0, 2).join(" ");
}

// ── Find a DB plant matching a scientific name ───────────────
async function findMatchInDB(
  scientificName: string,
  score: number
): Promise<IdentifyResponse["matchedPlant"]> {
  if (score < MATCH_THRESHOLD) return null;

  const normTarget = normalise(scientificName);

  // 1. Try exact slug match first (e.g. "aloe vera" → "aloe-vera")
  const slugGuess = normTarget.replace(/\s+/g, "-");
  const bySlug = await getPlantBySlug(slugGuess).catch(() => null);
  if (bySlug) {
    return {
      slug: bySlug.slug,
      common_name: bySlug.common_name,
      scientific_name: bySlug.scientific_name,
      score,
    };
  }

  // 2. Scan all plants for scientific name match (genus + species)
  const match = PLANTS.find(
    (p) =>
      normalise(p.scientific_name) === normTarget ||
      normalise(p.scientific_name).startsWith(normTarget.split(" ")[0]) // genus match
  );

  if (match) {
    return {
      slug: match.slug,
      common_name: match.common_name,
      scientific_name: match.scientific_name,
      score,
    };
  }

  return null;
}

// ── Route handler ────────────────────────────────────────────
export async function POST(req: NextRequest): Promise<NextResponse<IdentifyResponse>> {
  // 1. Check API key
  const apiKey = process.env.PLANTNET_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        results: [],
        matchedPlant: null,
        identified: false,
        error: "Plant identification service is not configured.",
      },
      { status: 503 }
    );
  }

  // 2. Parse uploaded image
  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json(
      { results: [], matchedPlant: null, identified: false, error: "Invalid form data." },
      { status: 400 }
    );
  }

  const imageFile = formData.get("image") as File | null;
  if (!imageFile) {
    return NextResponse.json(
      { results: [], matchedPlant: null, identified: false, error: "No image provided." },
      { status: 400 }
    );
  }

  // Validate file type
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  if (!allowedTypes.includes(imageFile.type)) {
    return NextResponse.json(
      {
        results: [],
        matchedPlant: null,
        identified: false,
        error: "Unsupported image format. Please use JPEG, PNG, or WebP.",
      },
      { status: 400 }
    );
  }

  // Validate file size (max 10 MB)
  if (imageFile.size > 10 * 1024 * 1024) {
    return NextResponse.json(
      {
        results: [],
        matchedPlant: null,
        identified: false,
        error: "Image too large. Maximum size is 10 MB.",
      },
      { status: 400 }
    );
  }

  // 3. Forward to PlantNet
  const plantNetForm = new FormData();
  plantNetForm.append("images", imageFile, imageFile.name);
  plantNetForm.append("organs", "auto"); // auto-detect plant organ

  const plantNetUrl = `${PLANTNET_BASE}?api-key=${apiKey}&lang=en&include-related-images=false&no-reject=false&nb-results=5`;

  let plantNetData: { results?: PlantNetResult[] };
  try {
    const response = await fetch(plantNetUrl, {
      method: "POST",
      body: plantNetForm,
    });

    if (!response.ok) {
      if (response.status === 404) {
        // PlantNet returns 404 when it cannot identify anything
        return NextResponse.json({
          results: [],
          matchedPlant: null,
          identified: false,
          error: "No plant could be identified in this image. Try a clearer, closer photograph.",
        });
      }
      if (response.status === 429) {
        return NextResponse.json(
          {
            results: [],
            matchedPlant: null,
            identified: false,
            error: "Identification service is temporarily rate-limited. Please try again shortly.",
          },
          { status: 429 }
        );
      }
      throw new Error(`PlantNet responded with ${response.status}`);
    }

    plantNetData = await response.json();
  } catch (err) {
    console.error("[/api/identify] PlantNet fetch error:", err);
    return NextResponse.json(
      {
        results: [],
        matchedPlant: null,
        identified: false,
        error: "Identification service is unavailable. The herbarium search still works.",
      },
      { status: 502 }
    );
  }

  const results: PlantNetResult[] = plantNetData.results ?? [];

  if (results.length === 0) {
    return NextResponse.json({ results: [], matchedPlant: null, identified: false });
  }

  // 4. Try to match the top result against our DB (Stage 7)
  const topResult = results[0];
  const matchedPlant = await findMatchInDB(
    topResult.species.scientificNameWithoutAuthor,
    topResult.score
  );

  // Also try second result if top didn't match
  let finalMatch = matchedPlant;
  if (!finalMatch && results[1]) {
    finalMatch = await findMatchInDB(
      results[1].species.scientificNameWithoutAuthor,
      results[1].score
    );
  }

  return NextResponse.json({
    results: results.slice(0, 5),
    matchedPlant: finalMatch,
    identified: true,
  });
}
