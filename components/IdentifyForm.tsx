"use client";
import { ChangeEvent, DragEvent, FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Camera, ImagePlus, LoaderCircle, Upload } from "lucide-react";
import type { Plant } from "@/lib/catalog";

type Match={scientificName:string;authorship:string;family:string;commonNames:string[];score:number};
const loadingLines=["Examining specimen…","Comparing botanical characteristics…","Consulting the herbarium…"];
async function toJpeg(file:File):Promise<File>{
  const image=await createImageBitmap(file);const scale=Math.min(1,1800/Math.max(image.width,image.height));const canvas=document.createElement("canvas");canvas.width=Math.round(image.width*scale);canvas.height=Math.round(image.height*scale);const context=canvas.getContext("2d");if(!context)throw new Error("Your browser could not prepare that image.");context.drawImage(image,0,0,canvas.width,canvas.height);image.close();
  const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(new Error("Could not prepare the photo. Try another image.")),"image/jpeg",.84));return new File([blob],"maomao-specimen.jpg",{type:"image/jpeg"});
}
export function IdentifyForm({plants}:{plants:Plant[]}){
  const [file,setFile]=useState<File|null>(null);const [preview,setPreview]=useState("");const [organ,setOrgan]=useState("auto");const [matches,setMatches]=useState<Match[]>([]);const [error,setError]=useState("");const [busy,setBusy]=useState(false);const [line,setLine]=useState(0);
  useEffect(()=>{if(!file){setPreview("");return;}const url=URL.createObjectURL(file);setPreview(url);return()=>URL.revokeObjectURL(url);},[file]);
  useEffect(()=>{if(!busy)return;const timer=window.setInterval(()=>setLine(value=>(value+1)%loadingLines.length),850);return()=>window.clearInterval(timer);},[busy]);
  function choose(event:ChangeEvent<HTMLInputElement>){const next=event.target.files?.[0];if(next){setError("");setMatches([]);setFile(next);}}
  function drop(event:DragEvent<HTMLLabelElement>){event.preventDefault();event.currentTarget.classList.remove("dragging");const next=event.dataTransfer.files?.[0];if(next){setFile(next);setError("");setMatches([]);}}
  async function submit(event:FormEvent){event.preventDefault();if(!file){setError("Choose a plant photo first.");return;}setBusy(true);setError("");setMatches([]);try{const prepared=await toJpeg(file);const form=new FormData();form.set("image",prepared);form.set("organ",organ);const response=await fetch("/api/identify",{method:"POST",body:form});const data=await response.json();if(!response.ok)throw new Error(data.error||"Identification is unavailable.");setMatches(data.results||[]);if(!data.results?.length)setError("No confident match was returned. Try a clear photo of one plant, especially its leaf or flower.");}catch(cause){setError(cause instanceof Error?cause.message:"The identification service is unavailable.");}finally{setBusy(false);}}
  function recordFor(match:Match){return plants.find(plant=>plant.scientificName.toLowerCase().replace(/\s+/g," ")===match.scientificName.toLowerCase().replace(/\s+/g,""));}
  return <div className="identify-layout"><div><form onSubmit={submit}>
    <label className="dropzone" onDragOver={event=>{event.preventDefault();event.currentTarget.classList.add("dragging");}} onDragLeave={event=>event.currentTarget.classList.remove("dragging")} onDrop={drop}>
      {preview?<img className="preview-image" src={preview} alt="Selected plant specimen"/>:<div><span className="drop-icon"><ImagePlus size={24}/></span><h2>Bring us a specimen</h2><p>Choose or drop one clear photo showing a single plant. A leaf or flower in focus helps the model compare features.</p><span className="file-button"><Upload size={14}/> Choose a photo</span></div>}
      <input type="file" accept="image/*" capture="environment" onChange={choose} aria-label="Choose a plant photo"/>
    </label>
    {file&&<div className="identify-options"><label>Plant part shown<select value={organ} onChange={event=>setOrgan(event.target.value)}><option value="auto">Let PlantNet detect it</option><option value="leaf">Leaf</option><option value="flower">Flower</option><option value="fruit">Fruit</option><option value="bark">Bark</option></select></label><button className="button button-jade" type="submit" disabled={busy}>{busy?<><LoaderCircle size={15} className="spin"/> Identifying…</>:<><Camera size={15}/> Identify specimen</>}</button></div>}
    {busy&&<p className="loading-copy" aria-live="polite">{loadingLines[line]}</p>}
    {error&&<div className="status-message error" role="status">{error}</div>}
    <p className="upload-consent">When you identify, this photo is sent securely to the Pl@ntNet identification service for analysis. The app does not save it. Results are possibilities with confidence scores, not a confirmed identification. Never eat or use a plant based on an app result.</p>
  </form>
  {!!matches.length&&<div className="identify-results"><h3>Possible matches</h3>{matches.map((match,index)=>{const profile=recordFor(match);return <div className="match-row" key={match.scientificName+"-"+index}><div><b>{match.commonNames[0]||match.scientificName}</b><small>{match.scientificName}{match.authorship?" "+match.authorship:""}{match.family?" · "+match.family:""}</small>{profile&&<Link className="citation" href={"/herbarium/"+profile.slug}>Read our sourced notes <ArrowUpRight size={13}/></Link>}</div><span className="match-score">{Math.round(match.score*100)}%<small className="score-label"> model score</small></span></div>})}<p className="upload-consent">A score ranks this model’s candidates; it is not a probability that a plant is safe or correctly identified.</p></div>}
  </div><aside className="identify-side"><div className="panel"><div className="panel-heading"><span className="panel-icon">✿</span><h3>How to photograph</h3></div><ul className="simple-list"><li>Frame one plant, close enough to see its features.</li><li>Use natural light and keep the image sharp.</li><li>When possible, show a leaf and a flower in separate attempts.</li><li>Compare every result with a trusted field guide.</li></ul></div><div className="inline-disclaimer"><b>Identification is not verification.</b> Similar species can be difficult to distinguish from a photo. Use a qualified local expert before handling unknown plants.</div></aside></div>;
}
