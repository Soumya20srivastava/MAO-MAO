"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Bookmark, Search, SlidersHorizontal } from "lucide-react";
import type { Plant } from "@/lib/catalog";
import type { LookupResponse } from "@/app/api/lookup/route";
import { useSavedPlants } from "@/lib/useSavedPlants";

const groups = ["All specimens", "Kitchen", "Flowering", "Root & rhizome", "Saved"];
const groupValue: Record<string, string> = { "All specimens": "All", "Saved": "Saved" };
export function HerbariumExplorer({ plants }: { plants: Plant[] }) {
  const [query, setQuery] = useState(""); const [active, setActive] = useState("All"); const {saved,toggleSave} = useSavedPlants(plants);
  const [lookup, setLookup] = useState<LookupResponse | null>(null); const [looking, setLooking] = useState(false);
  const visible = useMemo(() => plants.filter((plant) => {
    const matchesFilter = active === "All" || (active === "Saved" ? saved.includes(plant.slug) : plant.group === active);
    const text = (plant.name + " " + plant.scientificName + " " + plant.family + " " + plant.group).toLowerCase();
    return matchesFilter && (!query.trim() || text.includes(query.toLowerCase().trim()));
  }), [plants, active, saved, query]);

  const trimmedQuery = query.trim();
  const lookupMiss = visible.length === 0 && trimmedQuery.length >= 3;
  useEffect(() => {
    if (!lookupMiss) { setLookup(null); setLooking(false); return; }
    let cancelled = false;
    setLooking(true);
    const timer = setTimeout(async () => {
      try {
        const response = await fetch("/api/lookup?q=" + encodeURIComponent(trimmedQuery));
        const payload = await response.json() as LookupResponse;
        if (!cancelled) setLookup(payload);
      } catch {
        if (!cancelled) setLookup({ query: trimmedQuery, local: [], external: [], external_error: "Lookup failed." });
      } finally {
        if (!cancelled) setLooking(false);
      }
    }, 350);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [lookupMiss, trimmedQuery]);
  return <>
    <div className="search-row"><label className="search-control"><Search size={20}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search herbs, scientific names, or families…" aria-label="Search the herbarium"/><kbd>/</kbd></label><button className="filter-summary" type="button" onClick={() => document.querySelector("#filters")?.scrollIntoView({behavior:"smooth"})}><SlidersHorizontal size={17}/> Filters</button></div>
    <div className="filter-chips" id="filters" aria-label="Filter plants">{groups.map((label) => {const value = groupValue[label] ?? label;return <button key={label} className={active === value ? "chip active" : "chip"} onClick={() => setActive(value)} aria-pressed={active === value}>{label === "Saved" ? "♡ Saved" : label}</button>;})}</div>
    <div className="results-meta"><span>{visible.length} specimen{visible.length === 1 ? "" : "s"}</span><span>{saved.length + " saved to your shelf"}</span></div>
    <div className="plant-grid">{visible.map((plant) => <article className={"plant-card tone-" + plant.color} key={plant.slug}>
      <div className="plant-card-top"><span className="specimen-tag">{plant.group}</span><button className={"bookmark " + (saved.includes(plant.slug) ? "is-saved" : "")} onClick={() => toggleSave(plant.slug)} aria-label={saved.includes(plant.slug) ? "Remove " + plant.name + " from shelf" : "Save " + plant.name + " to shelf"} aria-pressed={saved.includes(plant.slug)}><Bookmark size={18} fill={saved.includes(plant.slug) ? "currentColor" : "none"}/></button></div>
      <Link className="plant-card-link" href={"/herbarium/" + plant.slug}><span className="plant-glyph" aria-hidden="true">{plant.icon}</span><h3>{plant.name}</h3><span className="latin">{plant.scientificName}</span><p>{plant.summary}</p><div className="plant-card-footer"><span className={plant.reviewed ? "source-pill" : "source-pill pending"}>{plant.reviewed ? "Source reviewed" : "Review pending"}</span><span className="explore-link">Open record <ArrowUpRight size={15}/></span></div></Link>
    </article>)}{!visible.length && <div className="empty-state"><span>⌕</span><h3>{lookup?.external?.length ? "Not in the cabinet yet" : "No specimens found"}</h3><p>{lookup?.external?.length ? `"${trimmedQuery}" matches a real plant, but the cabinet has no source-linked record for it yet.` : "Try another plant name, family, or collection."}</p>{looking && <p className="loading-copy">Checking botanical records…</p>}{!looking && lookup?.external_error && <p className="muted small">{lookup.external_error}</p>}{!looking && lookup?.external?.length ? <div className="identify-results">{lookup.external.map((candidate) => <div className="match-row" key={candidate.scientific_name}><div><b>{candidate.scientific_name}</b><small>{[candidate.common_names.slice(0, 2).join(", "), candidate.family, candidate.taxonomic_status.toLowerCase()].filter(Boolean).join(" · ")}</small></div>{candidate.gbif_key ? <a className="text-link" href={"https://www.gbif.org/species/" + candidate.gbif_key} target="_blank" rel="noreferrer">Check the taxonomy <ArrowUpRight size={13}/></a> : null}</div>)}</div> : null}<button className="text-button" onClick={() => {setQuery("");setActive("All");}}>Clear search</button></div>}</div>
  </>;
}
