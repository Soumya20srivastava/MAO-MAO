"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

// Handwritten-style observations for card flip backs (in-character, per spec §5A)
const featured = [
  {
    slug: "chamomile",
    name: "Chamomile",
    latin: "Matricaria chamomilla",
    family: "Asteraceae",
    note: "A tea brewed from these sun-white flowers has soothed restless evenings for centuries. The ancients named it 'ground apple' — kneel close, and you will understand why.",
    tag: "Calming",
    tagColor: "text-plum",
    tagBg: "bg-plum/10",
  },
  {
    slug: "ginger",
    name: "Ginger",
    latin: "Zingiber officinale",
    family: "Zingiberaceae",
    note: "The knobbled rhizome carries more warmth than its size suggests. Recorded in Chinese materia medica over 2,000 years ago — and still earning its place at the table.",
    tag: "Digestive",
    tagColor: "text-muted-gold",
    tagBg: "bg-muted-gold/10",
  },
  {
    slug: "lavender",
    name: "Lavender",
    latin: "Lavandula angustifolia",
    family: "Lamiaceae",
    note: "Cut a sprig and hold it to the light. That silver-violet haze is not merely decorative — it is a field of volatile oils that have steadied hands and minds alike.",
    tag: "Aromatic",
    tagColor: "text-jade",
    tagBg: "bg-jade/10",
  },
];

interface PlantCardProps {
  plant: (typeof featured)[0];
}

function PlantCard({ plant }: PlantCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="relative h-80 cursor-pointer"
      style={{ perspective: "1000px" }}
      onClick={() => setFlipped((v) => !v)}
      onKeyDown={(e) => e.key === "Enter" && setFlipped((v) => !v)}
      tabIndex={0}
      role="button"
      aria-pressed={flipped}
      aria-label={`${plant.name} — click to ${flipped ? "see specimen data" : "read field note"}`}
    >
      {/* Card flipper wrapper */}
      <div
        className="relative w-full h-full transition-transform duration-[600ms]"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* ── Front face ─────────────────────────────────── */}
        <div
          className="absolute inset-0 card-parchment p-6 flex flex-col justify-between"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Tag */}
          <span
            className={cn(
              "self-start font-sans text-[10px] tracking-wider uppercase px-2 py-1",
              plant.tagBg,
              plant.tagColor
            )}
          >
            {plant.tag}
          </span>

          {/* Botanical illustration placeholder */}
          <div className="flex items-center justify-center flex-1 my-4">
            <svg
              width="80"
              height="80"
              viewBox="0 0 80 80"
              fill="none"
              className="text-jade opacity-20"
              aria-hidden="true"
            >
              <ellipse cx="40" cy="40" rx="28" ry="36" stroke="currentColor" strokeWidth="1" />
              <line x1="40" y1="4" x2="40" y2="76" stroke="currentColor" strokeWidth="0.8" />
              <path d="M40 20 Q52 28 44 36 Q36 28 40 20Z" fill="currentColor" opacity="0.4" />
              <path d="M40 36 Q52 44 44 52 Q36 44 40 36Z" fill="currentColor" opacity="0.3" />
              <path d="M40 20 Q28 28 36 36 Q44 28 40 20Z" fill="currentColor" opacity="0.25" />
            </svg>
          </div>

          {/* Name */}
          <div>
            <h3 className="font-serif text-2xl font-light text-ink mb-1">{plant.name}</h3>
            <p className="font-sans text-xs italic text-ink/50">{plant.latin}</p>
            <p className="font-sans text-xs text-ink/40 mt-1">{plant.family}</p>
          </div>

          {/* Flip hint */}
          <p className="font-sans text-[10px] text-muted-gold/60 uppercase tracking-wider mt-3">
            Click for field note ↗
          </p>
        </div>

        {/* ── Back face ──────────────────────────────────── */}
        <div
          className="absolute inset-0 bg-jade-deep text-parchment p-6 flex flex-col justify-between"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div>
            <p className="font-sans text-[10px] tracking-wider uppercase text-parchment/40 mb-3">
              Maomao&rsquo;s Notes
            </p>
            <p className="font-serif text-lg italic leading-relaxed text-parchment/90">
              &ldquo;{plant.note}&rdquo;
            </p>
          </div>

          <div className="flex items-center justify-between mt-4">
            <Link
              href={`/herbarium/${plant.slug}`}
              onClick={(e) => e.stopPropagation()}
              className="font-sans text-xs tracking-wider uppercase text-muted-gold hover:text-parchment transition-colors border-b border-muted-gold/40 hover:border-parchment pb-0.5"
            >
              View full profile →
            </Link>
            <span className="font-sans text-[10px] text-parchment/30">Click to flip back</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedSpecimens() {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-8 py-24" aria-labelledby="featured-heading">
      {/* Section header */}
      <div className="flex flex-col items-center text-center mb-16">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-gold mb-3">
          Featured Specimens
        </p>
        <h2
          id="featured-heading"
          className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-light text-ink"
        >
          From the Herbarium
        </h2>
        <p className="font-sans text-sm text-ink/50 mt-3 max-w-md">
          Click any card to reveal a field note. Each specimen is documented
          from verified botanical sources.
        </p>
      </div>

      {/* Card grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((plant) => (
          <PlantCard key={plant.slug} plant={plant} />
        ))}
      </div>

      {/* Link to full herbarium */}
      <div className="text-center mt-12">
        <Link
          href="/herbarium"
          className="inline-block font-sans text-sm tracking-wider uppercase text-ink/60 hover:text-ink border-b border-ink/20 hover:border-ink pb-0.5 transition-colors duration-200"
        >
          Explore all specimens →
        </Link>
      </div>
    </section>
  );
}
