import type { Metadata } from "next";
import { HerbariumExplorer } from "@/components/HerbariumExplorer";
import { getPlants } from "@/lib/data";
export const metadata:Metadata={title:"Herbarium"};
export const dynamic="force-dynamic";
export default async function HerbariumPage(){const plants=await getPlants();return <div className="page-wrap"><div className="page-title-row"><div><span className="eyebrow">THE REFERENCE SHELF</span><h1>Herbarium</h1><p>A growing catalogue of plant records, each with its source and review status.</p></div><span className="record-stamp">FIELD REGISTER<br/><b>{String(plants.length).padStart(2,"0")}</b> ENTRIES</span></div><HerbariumExplorer plants={plants}/><div className="inline-disclaimer">Botanical names and health notes are not interchangeable. Records awaiting review do not make use or safety claims.</div></div>}
