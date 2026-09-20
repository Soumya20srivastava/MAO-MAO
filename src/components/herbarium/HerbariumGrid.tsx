"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import type { PlantSummary } from "@/types/plant";
import { cn } from "@/lib/utils";

// ── PlantCard ─────────────────────────────────────────────────
function PlantCard({ plant }: { plant: PlantSummary }) {
  return (
    <Link
      href={`/herbarium/${plant.slug}`}
      className="group block card-parchment p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
    >
      {/* Botanical illustration placeholder */}
      <div className="flex items-center justify-center h-32 mb-4 border border-muted-gold/10 bg-jade-deep/[0.03]">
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
            className="font-sans text-[10px] tracking-wider uppercase px-2 py-0.5 bg-jade-deep/[0.08] text-jade-deep"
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

      {/* Primary use */}
      {plant.primaryUseCategory && (
        <p className="font-sans text-xs text-ink/50">{plant.primaryUseCategory}</p>
      )}

      {/* Family */}
      <p className="font-sans text-[10px] text-ink/30 mt-3 uppercase tracking-wider">
        {plant.family}
      </p>
    </Link>
  );
}

// ── HerbariumGrid ─────────────────────────────────────────────
interface HerbariumGridProps {
  plants: PlantSummary[];
  tags: string[];
}

export default function HerbariumGrid({ plants, tags }: HerbariumGridProps) {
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
      {/* ── Search + filter bar ─────────────────────────── */}
      <div className="mb-10 space-y-4">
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
          {tags.map((tag) => (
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

      {/* ── Results count ────────────────────────────────── */}
      <p className="font-sans text-xs text-ink/40 mb-6 uppercase tracking-wider">
        {filtered.length} {filtered.length === 1 ? "specimen" : "specimens"} found
      </p>

      {/* ── Grid ─────────────────────────────────────────── */}
      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <p className="font-serif text-2xl font-light text-ink/40 mb-2">No specimens found</p>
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
