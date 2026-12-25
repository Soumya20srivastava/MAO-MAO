import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldAlert } from "lucide-react";
import { notFound } from "next/navigation";
import { getPlant, getPlants } from "@/lib/data";
import { SavePlantButton } from "@/components/SavePlantButton";

export const dynamicParams = true;
export const dynamic = "force-dynamic";
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata> {
  const {slug}=await params; const plant=await getPlant(slug);
  return {title:plant?.name??"Plant not found",description:plant?.summary};
}
export default async function PlantPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params; const plant=await getPlant(slug); if(!plant)return notFound();
  const plants=await getPlants();
  return <div className="page-wrap profile-page">
    <Link href="/herbarium" className="back-link"><ArrowLeft size={15}/> Back to the herbarium</Link>
    <section className={"profile-hero tone-"+plant.color}>
      <div><span className="eyebrow">{plant.family} · {plant.group}</span><h1>{plant.name}</h1><p className="latin large">{plant.scientificName}</p><p>{plant.summary}</p><span className={plant.reviewed?"source-pill":"source-pill pending"}>{plant.reviewed?"Source reviewed":"Needs source review"}</span></div>
      <span className="profile-glyph" aria-hidden="true">{plant.icon}</span>
    </section>
    <div className="profile-content">
      <div className="profile-main"><div className="section-heading compact"><div><span className="eyebrow">FIELD NOTES</span><h2>What the sources say</h2><p>Evidence, traditional use, and safety remain distinct.</p></div></div>
        {plant.claims.map((claim,index)=><article className="claim-card" key={claim.kind+"-"+index}>
          <div className="claim-top"><span className={"claim-kind kind-"+claim.kind}>{claim.kind.replace("_"," ")}</span><span className="evidence-label">{claim.evidence.replaceAll("_"," ")}</span></div>
          <p>{claim.statement}</p>
          {(claim.preparation||claim.population)&&<div className="claim-context">{claim.preparation&&<span><b>Preparation:</b> {claim.preparation}</span>}{claim.population&&<span><b>Population:</b> {claim.population}</span>}</div>}
          <a className="citation" href={claim.source.url} target={claim.source.url.startsWith("http")?"_blank":undefined} rel={claim.source.url.startsWith("http")?"noreferrer":undefined}><span>{claim.source.publisher} · {claim.source.title}</span><ArrowUpRight size={14}/></a>
        </article>)}
      </div>
      <aside className="profile-aside">
        <div className="panel profile-aside-panel"><div className="panel-heading"><span className="panel-icon alert"><ShieldAlert size={17}/></span><h3>Safety note</h3></div><p>Use this profile for learning, not treatment decisions. Check the linked source for current cautions and discuss personal use or interactions with a qualified health professional.</p><p>Photo identification is uncertain; do not eat or use a plant based on an app result.</p></div>
        <div className="panel profile-aside-panel"><div className="panel-heading"><span className="panel-icon">⌕</span><h3>In this cabinet</h3></div>{plants.filter(item=>item.slug!==plant.slug).slice(0,4).map(item=><Link className="related-link" href={"/herbarium/"+item.slug} key={item.slug}><span>{item.name}</span><ArrowUpRight size={14}/></Link>)}</div>
        <SavePlantButton slug={plant.slug} name={plant.name} plants={plants}/>
      </aside>
    </div>
    <div className="inline-disclaimer"><b>Educational only.</b> Not medical advice. Traditional-use records are not clinical evidence.</div>
  </div>;
}
