/**
 * POST /api/ask
 *
 * Stage 8: keyword extraction → Supabase retrieval → structured answer
 * Stage 9: wraps retrieval context with Claude (Anthropic) for natural language
 *
 * Request body: { question: string }
 * Response:     { answer: string; sources: SourceItem[]; plants: PlantRef[]; usedAI: boolean }
 */
import { NextRequest, NextResponse } from "next/server";
import { PLANTS } from "@/data/plants";
import type { Plant } from "@/types/plant";

export interface SourceItem {
  name: string;
  url: string;
}

export interface PlantRef {
  slug: string;
  common_name: string;
  scientific_name: string;
}

export interface AskResponse {
  answer: string;
  sources: SourceItem[];
  plants: PlantRef[];
  usedAI: boolean;
  error?: string;
}

// ── Keyword extraction (Stage 8 — no AI) ────────────────────
const STOP_WORDS = new Set([
  "a","an","the","is","are","was","were","be","been","being",
  "have","has","had","do","does","did","will","would","could","should",
  "may","might","shall","can","need","dare","ought","used","what","which",
  "who","whom","this","that","these","those","am","i","me","my","myself",
  "we","our","ours","ourselves","you","your","yours","he","him","his",
  "she","her","hers","it","its","they","them","their","theirs",
  "and","but","or","nor","for","so","yet","because","if","when","where",
  "how","why","tell","me","about","plant","herb","herbal","use","uses",
  "good","for","what","is","are","there","any","of","to","in","on","at",
  "with","from","by","as","into","through","during","before","after",
  "above","below","between","out","off","over","under","then","than",
  "too","very","just","not","no","nor","so","yet","both","either",
  "neither","each","few","more","most","other","some","such","up","down",
]);

function extractKeywords(question: string): string[] {
  return question
    .toLowerCase()
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
}

// ── Score a plant against keywords ──────────────────────────
function scorePlant(plant: Plant, keywords: string[]): number {
  let score = 0;
  const haystack = [
    plant.common_name,
    plant.scientific_name,
    plant.description,
    ...plant.tags,
    ...plant.uses.map((u) => `${u.category} ${u.description}`),
    ...plant.properties.map((p) => `${p.property} ${p.description}`),
  ]
    .join(" ")
    .toLowerCase();

  for (const kw of keywords) {
    const count = (haystack.match(new RegExp(kw, "g")) ?? []).length;
    score += count;
    // Bonus for name match
    if (plant.common_name.toLowerCase().includes(kw)) score += 5;
    if (plant.scientific_name.toLowerCase().includes(kw)) score += 3;
    // Bonus for tag match
    if (plant.tags.some((t) => t.toLowerCase().includes(kw))) score += 2;
  }
  return score;
}

// ── Build a structured answer from retrieved plants (no AI) ──
function buildRetrievalAnswer(question: string, plants: Plant[]): string {
  if (plants.length === 0) {
    return (
      "I couldn't find plants in the herbarium that directly match your question. " +
      "Try rephrasing with specific plant names, symptoms, or properties " +
      "(e.g. 'calming plants', 'ginger uses', 'plants for digestion')."
    );
  }

  const q = question.toLowerCase();
  const lines: string[] = [];

  // Detect question intent
  const isSafety = /safe|danger|side effect|interact|warning|avoid|harmful|toxic/.test(q);
  const isEvidence = /evidence|study|studies|research|proven|effective/.test(q);
  const isUse = /use|good for|help|treat|benefit|remedy/.test(q);

  for (const plant of plants.slice(0, 3)) {
    lines.push(`**${plant.common_name}** *(${plant.scientific_name})*`);

    if (isSafety && plant.safety.length > 0) {
      const s = plant.safety[0];
      if (s.warning) lines.push(`⚠ ${s.warning}`);
      if (s.interaction) lines.push(`💊 Interactions: ${s.interaction}`);
      if (s.contraindication) lines.push(`🚫 ${s.contraindication}`);
    } else if (isEvidence) {
      const evidenced = plant.uses.filter(
        (u) => u.evidence_level !== "traditional_use"
      );
      if (evidenced.length > 0) {
        evidenced.slice(0, 2).forEach((u) => {
          const level =
            u.evidence_level === "established_evidence"
              ? "Established evidence"
              : "Preliminary evidence";
          lines.push(`• ${u.category}: ${u.description} [${level}]`);
        });
      } else {
        lines.push(`• Uses for this plant are based on traditional practice only.`);
      }
    } else if (isUse || plants.length > 0) {
      plant.uses.slice(0, 2).forEach((u) => {
        const label =
          u.evidence_level === "established_evidence"
            ? "✓"
            : u.evidence_level === "preliminary_evidence"
            ? "◐"
            : "○";
        lines.push(`${label} ${u.category}: ${u.description}`);
      });
    }

    lines.push("");
  }

  lines.push(
    "_Legend: ✓ Established evidence · ◐ Preliminary evidence · ○ Traditional use only_"
  );
  lines.push(
    "\n**Important:** This is for educational purposes only and does not constitute medical advice."
  );

  return lines.join("\n");
}

// ── Claude RAG (Stage 9) ─────────────────────────────────────
async function buildAIAnswer(
  question: string,
  plants: Plant[]
): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("No Anthropic key");

  // Build context from retrieved plants
  const context = plants
    .slice(0, 3)
    .map((p) => {
      const uses = p.uses
        .map((u) => `  - [${u.evidence_level}] ${u.category}: ${u.description}`)
        .join("\n");
      const safety = p.safety
        .map(
          (s) =>
            [s.warning, s.interaction, s.contraindication]
              .filter(Boolean)
              .join(". ")
        )
        .join(" ");
      return `Plant: ${p.common_name} (${p.scientific_name})\nFamily: ${p.family}\nDescription: ${p.description}\nUses:\n${uses}\nSafety: ${safety || "No specific warnings recorded."}`;
    })
    .join("\n\n---\n\n");

  const systemPrompt = `You are Maomao, a knowledgeable botanical apothecary assistant. 
You answer questions about plants clearly and honestly, ONLY using the provided plant database context.
Rules:
- Never invent properties, uses, or safety information not in the context
- Always distinguish traditional use from scientific evidence 
- Always include a brief safety/disclaimer note
- Be warm but precise
- Format clearly with plant names in bold
- Keep answers concise (200-300 words)
- End with: "Always consult a qualified healthcare professional before using plant-based remedies."`;

  const userMessage = `Based ONLY on the following plant database records, answer this question: "${question}"

DATABASE CONTEXT:
${context}

If the context doesn't contain enough information to answer properly, say so clearly rather than guessing.`;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: "claude-3-haiku-20240307",
      max_tokens: 512,
      system: systemPrompt,
      messages: [{ role: "user", content: userMessage }],
    }),
  });

  if (!response.ok) throw new Error(`Anthropic ${response.status}`);
  const data = await response.json();
  return data.content?.[0]?.text ?? "";
}

// ── Route handler ────────────────────────────────────────────
export async function POST(req: NextRequest): Promise<NextResponse<AskResponse>> {
  let body: { question?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { answer: "", sources: [], plants: [], usedAI: false, error: "Invalid request." },
      { status: 400 }
    );
  }

  const question = (body.question ?? "").trim();
  if (!question || question.length < 3) {
    return NextResponse.json(
      { answer: "", sources: [], plants: [], usedAI: false, error: "Please ask a question." },
      { status: 400 }
    );
  }

  if (question.length > 500) {
    return NextResponse.json(
      { answer: "", sources: [], plants: [], usedAI: false, error: "Question is too long (max 500 characters)." },
      { status: 400 }
    );
  }

  // 1. Extract keywords & retrieve relevant plants
  const keywords = extractKeywords(question);
  const scored = PLANTS.map((p) => ({ plant: p, score: scorePlant(p, keywords) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  const topPlants = scored.slice(0, 3).map((x) => x.plant);

  // 2. Collect sources from retrieved plants
  const sources: SourceItem[] = topPlants
    .flatMap((p) => p.sources)
    .slice(0, 5)
    .map((s) => ({ name: s.source_name, url: s.source_url }));

  // 3. Plant refs for UI links
  const plants: PlantRef[] = topPlants.map((p) => ({
    slug: p.slug,
    common_name: p.common_name,
    scientific_name: p.scientific_name,
  }));

  // 4. Generate answer — AI if available, structured retrieval otherwise
  let answer: string;
  let usedAI = false;

  if (process.env.ANTHROPIC_API_KEY && topPlants.length > 0) {
    try {
      answer = await buildAIAnswer(question, topPlants);
      usedAI = true;
    } catch (err) {
      console.error("[/api/ask] AI failed, falling back to retrieval:", err);
      answer = buildRetrievalAnswer(question, topPlants);
    }
  } else {
    answer = buildRetrievalAnswer(question, topPlants);
  }

  return NextResponse.json({ answer, sources, plants, usedAI });
}
