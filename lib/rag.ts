import type { Plant, PlantClaim } from "@/lib/catalog";
import { createSupabaseServerClient, supabaseConfigured } from "@/lib/supabase/server";

/**
 * Retrieval-augmented answer layer for Ask Maomao.
 *
 * Flow: the question is scored against claims already in the herbarium, the best
 * rows are put into a prompt, and one free model answers from those rows only.
 * The model never sees the wider catalogue and never answers from its own
 * knowledge. app/api/ask/route.ts falls back to the plain word search whenever
 * anything here fails, so a broken model call degrades the answer but never
 * breaks the page.
 *
 * COST RULE: OPENROUTER_MODEL is the Free Models Router. Never add a paid model
 * to this file. A paid model in a fallback list is billed silently the moment a
 * free one is rate limited.
 */

export const ASK_DAILY_LIMIT = 20;

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const OPENROUTER_MODEL = "openrouter/free";
const REQUEST_TIMEOUT_MS = 20_000;
const MAX_ROWS = 7;
const MAX_ROWS_PER_PLANT = 3;
const MAX_ANSWER_CHARS = 900;
const MAX_STATEMENT_CHARS = 420;

export type AskCitation = {
  plant: string;
  scientificName: string;
  kind: string;
  evidence: string;
  statement: string;
  source: { publisher: string; title: string; url: string };
};

export type RagOutcome =
  | { ok: true; answer: string; citations: AskCitation[] }
  | { ok: false; reason: string };

type AskSupabaseClient = Awaited<ReturnType<typeof createSupabaseServerClient>>;

/* ---------------------------------------------------------------- session -- */

/**
 * The signed-in user for this request, or null. There is no session helper in
 * this project yet, so this calls supabase.auth.getUser() directly, the same
 * call middleware.ts and the auth callback rely on.
 */
export async function getAskSession(): Promise<{ supabase: AskSupabaseClient; userId: string } | null> {
  if (!supabaseConfigured()) return null;
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) return null;
    return { supabase, userId: data.user.id };
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------ quota -- */

export type QuotaCheck =
  | { status: "ok"; remaining: number }
  | { status: "exhausted" }
  | { status: "error"; detail: string };

/**
 * Reads today's count without changing it. The question is recorded only after
 * the model actually answers, so a failed call costs the user nothing. Two
 * requests fired at the same instant can both pass this check, which is a
 * deliberate trade: the alternative was a refund function that a signed-in user
 * could call in a loop to reset their own limit.
 */
export async function checkAskQuota(supabase: AskSupabaseClient): Promise<QuotaCheck> {
  const { data, error } = await supabase.rpc("ask_quota_remaining", { p_limit: ASK_DAILY_LIMIT });
  if (error) return { status: "error", detail: error.message };
  const row = (Array.isArray(data) ? data[0] : data) as { allowed?: boolean; remaining?: number } | null;
  if (!row || typeof row.allowed !== "boolean") {
    return { status: "error", detail: "ask_quota_remaining returned no usable row" };
  }
  if (!row.allowed) return { status: "exhausted" };
  return { status: "ok", remaining: typeof row.remaining === "number" ? row.remaining : 0 };
}

/** Counts one answered question. Only ever increases the counter. */
export async function recordAskQuestion(supabase: AskSupabaseClient): Promise<void> {
  const { error } = await supabase.rpc("consume_ask_quota");
  if (error) console.error(`[ask] could not record the question against the daily limit: ${error.message}`);
}

/* -------------------------------------------------------------- retrieval -- */

// Same spirit as the word search in the route, plus a few words that only
// describe the corpus itself.
const STOP_WORDS = new Set([
  "the", "and", "for", "with", "about", "what", "does", "have", "from", "into", "this", "that",
  "can", "could", "should", "would", "tell", "me", "use", "using", "plant", "herb", "herbs",
  "help", "safe", "safely", "take", "taking", "good", "best", "are", "is", "a", "an", "to", "of",
  "in", "on", "my", "i", "say", "says", "said", "note", "notes", "source", "sources", "claim",
  "claims", "anything", "something", "there", "they", "them", "its", "was", "were", "any", "how",
  "why", "when", "which", "who", "you", "your",
]);

/** Light plural folding so "leaves" meets "leaf" and "studies" meets "study". */
function normaliseTerm(term: string): string {
  if (term.length > 4 && term.endsWith("ies")) return `${term.slice(0, -3)}y`;
  if (term.length > 3 && term.endsWith("s") && !term.endsWith("ss")) return term.slice(0, -1);
  return term;
}

function tokenise(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .map((token) => token.replace(/^-+|-+$/g, ""))
    .map(normaliseTerm)
    .filter((token) => token.length > 2 && !STOP_WORDS.has(token));
}

type IndexedClaim = { plant: Plant; claim: PlantClaim; terms: Map<string, number> };

function indexClaim(plant: Plant, claim: PlantClaim): IndexedClaim {
  const terms = new Map<string, number>();
  const add = (text: string, weight: number) => {
    for (const term of tokenise(text)) terms.set(term, Math.max(terms.get(term) ?? 0, weight));
  };
  add(plant.name, 6);
  add(plant.scientificName, 5);
  add(plant.family, 3);
  add(plant.group, 2);
  // Kind outranks the source title on purpose: every NCCIH sheet is titled
  // "X: Usefulness and Safety", so a title-only match on "safety" would make a
  // safety note rank level with a taxonomy note.
  add(claim.kind.replace(/_/g, " "), 3);
  add(`${claim.source.publisher} ${claim.source.title}`, 1.5);
  add(claim.evidence.replace(/_/g, " "), 1);
  add(claim.statement, 1);
  add(`${claim.preparation ?? ""} ${claim.population ?? ""}`, 1);
  return { plant, claim, terms };
}

/**
 * Best matching claims, ranked by weighted term overlap and weighted by how rare
 * each term is across the corpus. No embeddings and no extra service: a 478-plant
 * catalogue is small enough that this is exact and instant.
 */
export function retrieveClaims(plants: Plant[], question: string, limit = MAX_ROWS): IndexedClaim[] {
  const queryTerms = [...new Set(tokenise(question))];
  if (!queryTerms.length) return [];

  const documents = plants.flatMap((plant) =>
    plant.claims
      .filter((claim) => claim.source.url.startsWith("http"))
      .map((claim) => indexClaim(plant, claim)),
  );
  if (!documents.length) return [];

  const documentFrequency = new Map<string, number>();
  for (const document of documents) {
    for (const term of document.terms.keys()) {
      documentFrequency.set(term, (documentFrequency.get(term) ?? 0) + 1);
    }
  }

  const scored = documents
    .map((document) => {
      let score = 0;
      for (const term of queryTerms) {
        const weight = document.terms.get(term);
        if (!weight) continue;
        score += weight * Math.log(1 + documents.length / (1 + (documentFrequency.get(term) ?? 0)));
      }
      return { document, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const picked: IndexedClaim[] = [];
  const perPlant = new Map<string, number>();
  for (const { document } of scored) {
    if (picked.length >= limit) break;
    const used = perPlant.get(document.plant.slug) ?? 0;
    if (used >= MAX_ROWS_PER_PLANT) continue;
    perPlant.set(document.plant.slug, used + 1);
    picked.push(document);
  }
  return picked;
}

/* ----------------------------------------------------------------- prompt -- */

const SYSTEM_PROMPT = [
  "You are the reader for Maomao's Herbarium, a source-linked catalogue of medicinal plants.",
  "Answer the question using ONLY the numbered source notes in the user message.",
  "Rules:",
  "1. Never use outside knowledge. If the notes do not answer the question, say the herbarium has no source note for it.",
  "2. Never give medical advice, a diagnosis, a dose, or a treatment plan. Report only what the notes say.",
  "3. Cite every note you use by its number in square brackets, like [1] or [2][3].",
  "4. Reply in one short paragraph of plain prose, at most three sentences. No lists, no headings, no markdown.",
].join("\n");

function formatRow({ plant, claim }: IndexedClaim, index: number): string {
  const parts = [
    `[${index + 1}] ${plant.name} (${plant.scientificName})`,
    `kind: ${claim.kind.replace(/_/g, " ")}`,
    `evidence: ${claim.evidence.replace(/_/g, " ")}`,
    `note: ${claim.statement.slice(0, MAX_STATEMENT_CHARS)}`,
  ];
  if (claim.preparation) parts.push(`preparation: ${claim.preparation.slice(0, 160)}`);
  if (claim.population) parts.push(`population: ${claim.population.slice(0, 120)}`);
  parts.push(`source: ${claim.source.publisher} - ${claim.source.title}`);
  return parts.join(" | ");
}

/** Keeps the answer inside the one <p> the UI gives it. */
function cleanAnswer(raw: string): string {
  return raw
    .replace(/\r/g, " ")
    .replace(/[*`#]/g, "")
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_ANSWER_CHARS);
}

/** Providers return either a string or an array of parts; accept both. */
function readContent(content: unknown): string {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => (part && typeof part === "object" && "text" in part ? String((part as { text?: unknown }).text ?? "") : ""))
      .join(" ");
  }
  return "";
}

function pickCitations(answer: string, documents: IndexedClaim[]): AskCitation[] {
  const cited = new Set<number>();
  for (const match of answer.matchAll(/\[(\d{1,2})\]/g)) {
    const index = Number(match[1]) - 1;
    if (index >= 0 && index < documents.length) cited.add(index);
  }
  const chosen = cited.size ? [...cited].sort((a, b) => a - b).map((index) => documents[index]) : documents;
  return chosen.map(({ plant, claim }) => ({
    plant: plant.name,
    scientificName: plant.scientificName,
    kind: claim.kind,
    evidence: claim.evidence,
    statement: claim.statement,
    source: claim.source,
  }));
}

/* ------------------------------------------------------------------ answer -- */

export async function answerFromCatalogue(question: string, plants: Plant[]): Promise<RagOutcome> {
  const documents = retrieveClaims(plants, question);
  if (!documents.length) return { ok: false, reason: "no source notes matched the question" };

  const apiKey = process.env.OPENROUTER_API_KEY?.trim();
  if (!apiKey) return { ok: false, reason: "OPENROUTER_API_KEY is not set on the server" };

  const notes = documents.map(formatRow).join("\n");

  try {
    const response = await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "X-Title": "MAO-MAO Herbarium",
      },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: `Question: ${question}\n\nSource notes:\n${notes}` },
        ],
        temperature: 0.2,
        max_tokens: 320,
        stream: false,
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      cache: "no-store",
    });

    if (!response.ok) {
      const body = await response.text();
      return { ok: false, reason: `OpenRouter ${response.status}: ${body.slice(0, 300)}` };
    }

    const payload = (await response.json()) as { choices?: { message?: { content?: unknown } }[] };
    const answer = cleanAnswer(readContent(payload.choices?.[0]?.message?.content));
    if (!answer) {
      return { ok: false, reason: `empty answer from OpenRouter: ${JSON.stringify(payload).slice(0, 300)}` };
    }
    return { ok: true, answer, citations: pickCitations(answer, documents) };
  } catch (cause) {
    const detail = cause instanceof Error ? cause.message : String(cause);
    return { ok: false, reason: `request failed: ${detail}` };
  }
}
