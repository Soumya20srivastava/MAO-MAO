import type { Metadata } from "next";
import { Camera } from "lucide-react";
import { IdentifyForm } from "@/components/IdentifyForm";
import { getPlants } from "@/lib/data";
export const metadata:Metadata={title:"Identify a specimen"};
export default async function IdentifyPage(){const plants=await getPlants();return <div className="page-wrap"><div className="section-heading"><div><span className="eyebrow">A PHOTO-BASED CLUE</span><h1 className="page-heading">Identify a specimen</h1><p>Compare one clear plant photo against Pl@ntNet’s candidate matches.</p></div><span className="hero-mini-icon"><Camera size={21}/></span></div><IdentifyForm plants={plants}/></div>}
