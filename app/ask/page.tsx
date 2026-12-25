import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { AskForm } from "@/components/AskForm";
export const metadata:Metadata={title:"Ask Maomao"};
export default function AskPage(){return <div className="page-wrap"><div className="section-heading"><div><span className="eyebrow">SOURCE-BASED LOOKUP</span><h1 className="page-heading">Ask Maomao’s Notes</h1><p>Search reviewed herbarium notes and follow each result back to its source.</p></div><span className="hero-mini-icon"><Sparkles size={20}/></span></div><AskForm/></div>}
