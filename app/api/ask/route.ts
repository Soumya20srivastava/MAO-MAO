import { NextResponse } from "next/server";
import type { Plant } from "@/lib/catalog";
import { getPlants } from "@/lib/data";
import { ASK_DAILY_LIMIT, answerFromCatalogue, checkAskQuota, getAskSession, recordAskQuestion } from "@/lib/rag";

export const dynamic = "force-dynamic";
// A free model can be slow. Vercel allows 300s by default; this keeps the
// request bounded well inside that, and our own fetch timeout is shorter again.
export const maxDuration = 30;

const stopWords = new Set(["the","and","for","with","about","what","does","have","from","into","this","that","can","could","should","would","tell","me","use","using","plant","herb","herbs","help","safe","safely","take","taking","good","best","are","is","a","an","to","of","in","on","my","i"]);
const personalCarePattern = /\b(i have|i'm having|my (cough|pain|rash|fever|symptom)|what should i (take|use)|what can i take|cure|treat me|diagnos|medicine for|remedy for)\b/i;

type AskMatch = {
  plant: string;
  scientificName: string;
  kind: string;
  evidence: string;
  statement: string;
  source: { publisher: string; title: string; url: string };
};

type AskPayload = { intro: string; matches: AskMatch[]; noMatch: boolean };

/**
 * The original word search, unchanged. This is the fallback for every failure
 * in the AI path, so it has to keep working on its own and keep its exact
 * wording.
 */
function searchCatalogue(question: string, plants: Plant[]): AskPayload {
  const terms = [...new Set(question.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu," ").split(/\s+/).filter(word=>word.length>2&&!stopWords.has(word)))];
  const matches = plants.flatMap((plant) => plant.claims
    .filter((claim) => claim.source.url.startsWith("http"))
    .map((claim) => {
      const haystack = (plant.name+" "+plant.scientificName+" "+plant.family+" "+claim.statement+" "+claim.kind).toLowerCase();
      const score = terms.reduce((sum,term)=>sum+(haystack.includes(term)?(plant.name.toLowerCase().includes(term)?3:1):0),0);
      return {plant,claim,score};
    })
    .filter(item=>item.score>0))
    .sort((a,b)=>b.score-a.score).slice(0,6);
  const personalCare = personalCarePattern.test(question);
  if (!matches.length) return {
    intro: personalCare
      ? "I can’t assess symptoms or suggest a treatment. The herbarium has no source-backed note that matches this question. For medical concerns, contact a qualified health professional."
      : "I couldn’t find a source-backed note that matches that question in this herbarium yet.",
    matches: [], noMatch: true,
  };
  return {
    intro: personalCare
      ? "I can’t diagnose symptoms or recommend a plant for treatment. These are educational source notes that match some of your words; consult a qualified health professional about your situation."
      : "Here are the source-backed notes that match your question. This is a library search, not a diagnosis or personalized recommendation.",
    matches: matches.map(({plant,claim})=>({plant:plant.name,scientificName:plant.scientificName,kind:claim.kind,evidence:claim.evidence,statement:claim.statement,source:claim.source})),
    noMatch:false,
  };
}

export async function POST(request: Request) {
  let question = "";
  try { const body = await request.json() as { question?: unknown }; question = typeof body.question === "string" ? body.question.trim().slice(0,500) : ""; }
  catch { return NextResponse.json({ error: "Enter a question to search the herbarium." }, { status: 400 }); }
  if (question.length < 2) return NextResponse.json({ error: "Write a few words so I can search the source notes." }, { status: 400 });

  const plants = await getPlants();
  const search = searchCatalogue(question, plants);
  // Dev only, so a fallback is never silent on her machine. Production responses
  // stay clean; the reason is in the server log either way.
  const devDetail = (reason: string) => (process.env.NODE_ENV === "production" ? {} : { reason });

  // A symptom or treatment question never reaches the model. The existing
  // refusal wording handles it, which is the safest answer this app can give.
  if (personalCarePattern.test(question)) {
    return NextResponse.json({ ...search, mode: "search" });
  }

  const session = await getAskSession();
  if (!session) {
    console.warn("[ask] ai reader skipped: no signed-in user, returning the plain source search");
    return NextResponse.json({ ...search, mode: "search" });
  }

  const quota = await checkAskQuota(session.supabase);
  if (quota.status === "error") {
    console.error(`[ask] ai reader skipped: quota check failed (${quota.detail}). Has supabase/migrations/20261226000000_ask_quota.sql been applied?`);
    return NextResponse.json({ ...search, mode: "search", ...devDetail(`quota check failed: ${quota.detail}`) });
  }
  if (quota.status === "exhausted") {
    console.warn(`[ask] ai reader skipped: daily limit of ${ASK_DAILY_LIMIT} reached`);
    return NextResponse.json({
      ...search,
      intro: `You have used today’s ${ASK_DAILY_LIMIT} AI reads, so this is the plain source search. ${search.intro}`,
      mode: "search",
    });
  }

  const result = await answerFromCatalogue(question, plants);
  if (!result.ok) {
    // Nothing is recorded here, so a bad afternoon at OpenRouter does not eat
    // anyone's daily allowance.
    console.warn(`[ask] ai reader fell back to the plain source search: ${result.reason}`);
    return NextResponse.json({ ...search, mode: "search", ...devDetail(result.reason) });
  }

  await recordAskQuestion(session.supabase);

  return NextResponse.json({
    intro: result.answer,
    matches: result.citations,
    noMatch: false,
    mode: "rag",
    remaining: Math.max(quota.remaining - 1, 0),
  });
}

