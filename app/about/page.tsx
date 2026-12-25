import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, ShieldAlert } from "lucide-react";
export const metadata:Metadata={title:"About and sources"};
const sources=[
  {name:"NCCIH · Herbs at a Glance",desc:"Research summaries, potential side effects, and cautions for selected herbs and botanicals.",url:"https://www.nccih.nih.gov/health/herbsataglance"},
  {name:"Kew · Plants of the World Online",desc:"A global botanical reference for plant names and taxonomy. Cite records and verify reuse terms before bulk imports.",url:"https://powo.science.kew.org/"},
  {name:"GBIF Species API",desc:"Documented scientific-name matching and taxonomic lookup. Match suggestions are not medicinal evidence.",url:"https://techdocs.gbif.org/en/openapi/v1/species"},
  {name:"Pl@ntNet API",desc:"Photo-based candidate identifications with confidence scores. A result does not confirm that a plant is safe.",url:"https://my.plantnet.org/doc/api/identify"},
];
export default function AboutPage(){return <div className="page-wrap">
  <div className="section-heading"><div><span className="eyebrow">METHOD &amp; SOURCES</span><h1 className="page-heading">A cabinet with its labels showing</h1><p>We keep the source trail beside each botanical note.</p></div><span className="hero-mini-icon"><BookOpen size={20}/></span></div>
  <div className="about-grid">
    <section className="about-card"><span className="eyebrow">THE METHOD</span><h2>Facts need provenance</h2><p>Taxonomy, traditional-use context, research evidence, and safety notes are stored as separate, cited records. A species match does not validate a health claim. Records marked “Review pending” are browse-only and do not include medical or safety advice.</p><p>Ask Maomao searches reviewed records and shows their sources. When no matching record exists, it says so. It does not use a language model to fill gaps.</p></section>
    <section className="about-card" id="safety"><span className="eyebrow">SAFETY</span><h2><ShieldAlert size={17}/> Educational use only</h2><p>This website does not diagnose a condition, recommend a plant for symptoms, or provide dosage or extraction instructions. It cannot verify a photo identification. Never eat or use a plant based on an app result. Speak with a qualified health professional about personal use, interactions, medicines, pregnancy, or health concerns.</p></section>
  </div>
  <section className="about-card sources-card" id="sources"><span className="eyebrow">REFERENCE SHELF</span><h2>Primary source starting points</h2>{sources.map(source=><div className="source-record" key={source.url}><a href={source.url} target="_blank" rel="noreferrer"><span>{source.name}<small>{source.desc}</small></span><ArrowUpRight size={15}/></a></div>)}</section>
  <section className="about-card stack-card" id="deploy"><span className="eyebrow">LOCAL &amp; DEPLOYABLE</span><h2>How to run this project</h2><p>The catalog and source-based Q&amp;A work in local mode. Supabase enables reviewed data, email-link sign-in, cross-device saved plants, and journal entries. PlantNet enables photo matching. Both services are optional until configured.</p><ol><li>Open this folder in VS Code and copy <code>.env.example</code> to <code>.env.local</code>.</li><li>Follow the project <code>README.md</code> to configure Supabase and PlantNet and run <code>npm run dev</code>.</li><li>Publish this folder to a GitHub repository, then connect that repository to AWS Amplify.</li></ol><p>No AWS access key is used in the app. Amplify deploys through its linked repository and an AWS service role.</p></section>
  <div className="inline-disclaimer"><b>Educational only.</b> Not medical advice. Traditional-use records are not clinical evidence.</div>
</div>}
