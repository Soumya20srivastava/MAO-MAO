"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import type { Plant } from "@/types/plant";
import { ALL_TAGS } from "@/data/plants";
import { cn } from "@/lib/utils";

const EVIDENCE_LABEL: Record<string, string> = {
  traditional_use: "Traditional",
  preliminary_evidence: "Preliminary",
  established_evidence: "Established",
};

const EVIDENCE_COLOR: Record<string, string> = {
  traditional_use: "bg-dusty-rose/20 text-dusty-rose",
  preliminary_evidence: "bg-muted-gold/20 text-muted-gold",
  established_evidence: "bg-jade/20 text-jade",
};

function PlantCard({ plant }: { plant: Plant }) {
  // Pick the highest evidence level use
  const topUse = [...plant.uses].sort((a, b) => {
    const order = { established_evidence: 0, preliminary_evidence: 1, traditional_use: 2 };
    return order[a.evidence_level] - order[b.evidence_level];
  })[0];

  return (
    <Link
      href={`/herbarium/${plant.slug}`}
      className="group block card-parchment p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
    >
      {/* Botanical illustration placeholder */}
      <div className="flex items-center justify-center h-32 mb-4 border border-muted-gold/10 bg-jade-deep/3">
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          fill="none"
          className="text-jade/30 group-hover:text-jade/50 transition-colors duration-300"
          aria-hidden="true"
        >
          <ellipse cx="32" cy="32" rx="20" ry="28" stroke="currentColor" strokeWidth="1" />
          <line x1="32" y1="4" x2="32" y2="60" stroke="currentColor" strokeWidth="0.8" />
          <path d="M32 18 Q42 24 38 32 Q30 24 32 18Z" fill="currentColor" opacity="0.5" />
          <path d="M32 32 Q42 38 38 46 Q30 38 32 32Z" fill="currentColor" opacity="0.3" />
          <path d="M32 18 Q22 24 26 32 Q34 24 32 18Z" fill="currentColor" opacity="0.35" />
          <path d="M32 32 Q22 38 26 46 Q34 38 32 32Z" fill="currentColor" opacity="0.2" />
        </svg>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1 mb-3">
        {plant.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="font-sans text-[10px] tracking-wider uppercase px-2 py-0.5 bg-jade-deep/8 text-jade-deep"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Name */}
      <h3 className="font-serif text-xl font-light text-ink group-hover:text-jade transition-colors duration-200 mb-0.5">
        {plant.common_name}
      </h3>
      <p className="font-sans text-xs italic text-ink/50 mb-3">{plant.scientific_name}</p>

      {/* Description excerpt */}
      <p className="font-sans text-xs text-ink/60 leading-relaxed line-clamp-2 mb-4">
        {plant.description}
      </p>

      {/* Top use + evidence badge */}
      {topUse && (
        <div className="flex items-center gap-2">
          <span className="font-sans text-xs text-ink/50">{topUse.category}</span>
          <span
            className={cn(
              "font-sans text-[9px] tracking-wider uppercase px-1.5 py-0.5",
              EVIDENCE_COLOR[topUse.evidence_level]
            )}
          >
            {EVIDENCE_LABEL[topUse.evidence_level]}
          </span>
        </div>
      )}

      {/* Family */}
      <p className="font-sans text-[10px] text-ink/30 mt-3 uppercase tracking-wider">
        {plant.family}
      </p>
    </Link>
  );
}

interface HerbariumGridProps {
  plants: Plant[];
}

export default function HerbariumGrid({ plants }: HerbariumGridProps) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return plants.filter((p) => {
      const matchesTag = !activeTag || p.tags.includes(activeTag);
      const matchesQuery =
        !q ||
        p.common_name.toLowerCase().includes(q) ||
        p.scientific_name.toLowerCase().includes(q) ||
        p.family.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTag && matchesQuery;
    });
  }, [plants, query, activeTag]);

  return (
    <div>
      {/* ── Search + filter bar ─────────────────────────────── */}
      <div className="mb-10 space-y-4">
        {/* Search */}
        <div className="relative max-w-md">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/30"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Search plants, families, properties…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-cream border border-muted-gold/30 font-sans text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-jade transition-colors"
            aria-label="Search the herbarium"
          />
        </div>

        {/* Tag filters */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button
            onClick={() => setActiveTag(null)}
            className={cn(
              "font-sans text-xs tracking-wider uppercase px-3 py-1.5 border transition-colors duration-150",
              activeTag === null
                ? "bg-jade-deep text-parchment border-jade-deep"
                : "bg-transparent text-ink/60 border-ink/20 hover:border-jade hover:text-jade"
            )}
          >
            All
          </button>
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              className={cn(
                "font-sans text-xs tracking-wider uppercase px-3 py-1.5 border transition-colors duration-150",
                activeTag === tag
                  ? "bg-jade text-parchment border-jade"
                  : "bg-transparent text-ink/60 border-ink/20 hover:border-jade hover:text-jade"
              )}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* ── Results count ──────────────────────────────────── */}
      <p className="font-sans text-xs text-ink/40 mb-6 uppercase tracking-wider">
        {filtered.length} {filtered.length === 1 ? "specimen" : "specimens"} found
      </p>

      {/* ── Grid ───────────────────────────────────────────── */}
      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <p className="font-serif text-2xl font-light text-ink/40 mb-2">
            No specimens found
          </p>
          <p className="font-sans text-sm text-ink/30">
            Try a different search term or clear the tag filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((plant) => (
            <PlantCard key={plant.id} plant={plant} />
          ))}
        </div>
      )}
    </div>
  );
}
