import { NextResponse } from "next/server";
import { getPlantNetApiKey } from "@/lib/plantnet-secret";

export const runtime = "nodejs";
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const requests = new Map<string, { count: number; resetAt: number }>();

export async function POST(request: Request) {
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_IMAGE_BYTES + 64_000) return NextResponse.json({ error: "The photo must be smaller than 4 MB." }, { status: 413 });
  const now = Date.now();
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const previous = requests.get(ip);
  if (previous && previous.resetAt > now && previous.count >= 12) {
    return NextResponse.json({ error: "The photo service is busy for this connection. Please try again later." }, { status: 429 });
  }
  requests.set(ip, previous && previous.resetAt > now ? { count: previous.count + 1, resetAt: previous.resetAt } : { count: 1, resetAt: now + 10 * 60_000 });

  let apiKey: string | null;
  try { apiKey = await getPlantNetApiKey(); }
  catch { return NextResponse.json({ error: "PlantNet is configured in AWS but the server could not read its secret. Check the Amplify SSR role and secret ARN." }, { status: 503 }); }
  if (!apiKey) return NextResponse.json({ error: "Plant identification is not configured. For local development, set PLANTNET_API_KEY in .env.local. In Amplify, set PLANTNET_SECRET_ARN and PLANTNET_REGION and give the SSR Compute role access to that secret." }, { status: 503 });
  try {
    const incoming = await request.formData();
    const image = incoming.get("image");
    const organValue = incoming.get("organ");
    const organ = typeof organValue === "string" && ["auto","leaf","flower","fruit","bark"].includes(organValue) ? organValue : "auto";
    if (!(image instanceof File)) return NextResponse.json({ error: "Choose a JPG or PNG plant photo first." }, { status: 400 });
    if (!["image/jpeg","image/png"].includes(image.type)) return NextResponse.json({ error: "PlantNet accepts JPEG or PNG photos. Choose a JPG/PNG or use the photo picker to compress it." }, { status: 415 });
    if (!image.size || image.size > MAX_IMAGE_BYTES) return NextResponse.json({ error: "The photo must be smaller than 4 MB. Try a smaller crop or lower-resolution image." }, { status: 413 });

    const outgoing = new FormData();
    outgoing.append("images", image, image.name || "specimen.jpg");
    outgoing.append("organs", organ);
    const url = new URL("https://my-api.plantnet.org/v2/identify/all");
    url.searchParams.set("api-key", apiKey);
    url.searchParams.set("lang", "en");
    url.searchParams.set("nb-results", "5");
    const response = await fetch(url, { method: "POST", body: outgoing, signal: AbortSignal.timeout(35_000), cache: "no-store" });
    if (!response.ok) {
      const status = response.status === 429 ? 429 : response.status >= 500 ? 502 : 400;
      return NextResponse.json({ error: response.status === 429 ? "PlantNet’s daily identification quota has been reached. Try later." : "PlantNet could not identify this image. Check the photo and try again." }, { status });
    }
    const payload = await response.json() as {
      results?: { score?: number; species?: { scientificNameWithoutAuthor?: string; scientificNameAuthorship?: string; family?: { scientificNameWithoutAuthor?: string }; commonNames?: string[] } }[];
      bestMatch?: string; remainingIdentificationRequests?: number;
    };
    const results = (payload.results ?? []).slice(0,5).map((item) => ({
      scientificName: item.species?.scientificNameWithoutAuthor ?? "Name unavailable",
      authorship: item.species?.scientificNameAuthorship ?? "",
      family: item.species?.family?.scientificNameWithoutAuthor ?? "",
      commonNames: (item.species?.commonNames ?? []).slice(0,4),
      score: Math.max(0,Math.min(1,item.score ?? 0)),
    }));
    return NextResponse.json({ results, bestMatch: payload.bestMatch ?? results[0]?.scientificName ?? null, remainingRequests: payload.remainingIdentificationRequests ?? null });
  } catch (error) {
    const message = error instanceof Error && error.name === "TimeoutError" ? "PlantNet took too long to respond. Try again in a moment." : "The identification service is temporarily unavailable.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
