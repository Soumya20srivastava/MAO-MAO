import { NextResponse } from "next/server";
import { getPlants } from "@/lib/data";

export const dynamic = "force-dynamic";
const stopWords = new Set(["the","and","for","with","about","what","does","have","from","into","this","that","can","could","should","would","tell","me","use","using","plant","herb","herbs","help","safe","safely","take","taking","good","best","are","is","a","an","to","of","in","on","my","i"]);
const personalCarePattern = /\b(i have|i'm having|my (cough|pain|rash|fever|symptom)|what should i (take|use)|what can i take|cure|treat me|diagnos|medicine for|remedy for)\b/i;

export async function POST(request: Request) {
  let question = "";
  try { const body = await request.json() as { question?: unknown }; question = typeof body.question === "string" ? body.question.trim().slice(0,500) : ""; }
  catch { return NextResponse.json({ error: "Enter a question to search the herbarium." }, { status: 400 }); }
  if (question.length < 2) return NextResponse.json({ error: "Write a few words so I can search the source notes." }, { status: 400 });
  const terms = [...new Set(question.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu," ").split(/\s+/).filter(word=>word.length>2&&!stopWords.has(word)))];
  const plants = await getPlants();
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
  if (!matches.length) return NextResponse.json({
    intro: personalCare
      ? "I can’t assess symptoms or suggest a treatment. The herbarium has no source-backed note that matches this question. For medical concerns, contact a qualified health professional."
      : "I couldn’t find a source-backed note that matches that question in this herbarium yet.",
    matches: [], noMatch: true,
  });
  return NextResponse.json({
    intro: personalCare
      ? "I can’t diagnose symptoms or recommend a plant for treatment. These are educational source notes that match some of your words; consult a qualified health professional about your situation."
      : "Here are the source-backed notes that match your question. This is a library search, not a diagnosis or personalized recommendation.",
    matches: matches.map(({plant,claim})=>({plant:plant.name,scientificName:plant.scientificName,kind:claim.kind,evidence:claim.evidence,statement:claim.statement,source:claim.source})),
    noMatch:false,
  });
}
