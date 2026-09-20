import Link from "next/link";
import type { Plant } from "@/types/plant";
import EvidenceBadge from "./EvidenceBadge";
import SaveToJournal from "@/components/journal/SaveToJournal";
import { cn } from "@/lib/utils";

interface PlantProfileProps {
  plant: Plant;
}

function Section({
  title,
  accent,
  children,
}: {
  title: string;
  accent?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-12" aria-labelledby={`section-${title.replace(/\s+/g, "-").toLowerCase()}`}>
      <h2
        id={`section-${title.replace(/\s+/g, "-").toLowerCase()}`}
        className={cn(
          "font-serif text-2xl font-light mb-6 pb-3 border-b",
          accent ?? "text-ink border-muted-gold/20"
        )}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function PlantProfile({ plant }: PlantProfileProps) {
  return (
    <article className="max-w-4xl mx-auto">
      {/* ── Breadcrumb ────────────────────────────────────── */}
      <nav className="mb-8 font-sans text-xs text-ink/40 uppercase tracking-wider" aria-label="Breadcrumb">
        <Link href="/herbarium" className="hover:text-jade transition-colors">
          Herbarium
        </Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-ink/60">{plant.common_name}</span>
      </nav>

      {/* ── Header ───────────────────────────────────────── */}
      <header className="mb-12">
        <div className="flex flex-wrap gap-2 mb-4">
          {plant.tags.map((tag) => (
            <span
              key={tag}
              className="font-sans text-[10px] tracking-wider uppercase px-2 py-1 bg-jade-deep/8 text-jade-deep"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="font-serif text-[clamp(2.5rem,7vw,5rem)] font-light text-ink leading-tight mb-2">
          {plant.common_name}
        </h1>
        <p className="font-serif text-xl italic text-ink/50 mb-1">{plant.scientific_name}</p>
        <p className="font-sans text-sm text-ink/40 uppercase tracking-wider mb-6">
          {plant.family} · {plant.genus}
        </p>

        <div className="flex flex-wrap items-center gap-3 mb-6">
          <SaveToJournal plantId={plant.id} plantName={plant.common_name} />
        </div>

        <hr className="ink-rule mb-8" />

        {/* Hero description */}
        <p className="font-sans text-base text-ink/70 leading-relaxed max-w-2xl">
          {plant.description}
        </p>

        {/* Habitat */}
        <div className="mt-6 p-4 bg-jade-deep/5 border-l-2 border-jade">
          <p className="font-sans text-xs tracking-wider uppercase text-jade mb-1">Habitat</p>
          <p className="font-sans text-sm text-ink/70">{plant.habitat}</p>
        </div>
      </header>

      {/* ── Disclaimer ───────────────────────────────────── */}
      <div
        className="mb-12 p-4 border border-imperial-red/20 bg-imperial-red/5"
        role="note"
        aria-label="Educational disclaimer"
      >
        <p className="font-sans text-xs text-imperial-red/80 leading-relaxed">
          <strong className="font-medium">Educational purposes only.</strong> This page does not
          constitute medical advice, diagnosis, or treatment recommendations. Always consult a
          qualified healthcare professional before using any plant-based remedy.
        </p>
      </div>

      {/* ── Parts ────────────────────────────────────────── */}
      {plant.parts.length > 0 && (
        <Section title="Plant Parts Used">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {plant.parts.map((part) => (
              <div key={part.id} className="card-parchment p-4">
                <p className="font-sans text-xs tracking-wider uppercase text-muted-gold mb-1">
                  {part.part_name}
                </p>
                <p className="font-sans text-sm text-ink/70 leading-relaxed">
                  {part.description}
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* ── Traditional Uses ─────────────────────────────── */}
      <Section title="Traditional Uses" accent="text-dusty-rose border-dusty-rose/20">
        <div className="space-y-4">
          {plant.uses
            .filter((u) => u.evidence_level === "traditional_use")
            .map((use) => (
              <div key={use.id} className="flex gap-4 items-start border-l-2 border-dusty-rose/40 pl-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <p className="font-sans text-sm font-medium text-ink">{use.category}</p>
                    <EvidenceBadge level={use.evidence_level} size="sm" />
                  </div>
                  <p className="font-sans text-sm text-ink/65 leading-relaxed">{use.description}</p>
                </div>
              </div>
            ))}
          {plant.uses.filter((u) => u.evidence_level === "traditional_use").length === 0 && (
            <p className="font-sans text-sm text-ink/40 italic">
              No traditional-only uses recorded for this specimen.
            </p>
          )}
        </div>
      </Section>

      {/* ── Scientific Evidence ──────────────────────────── */}
      <Section title="Scientific Evidence" accent="text-jade border-jade/20">
        <div className="space-y-4">
          {plant.uses
            .filter((u) => u.evidence_level !== "traditional_use")
            .map((use) => (
              <div key={use.id} className="flex gap-4 items-start border-l-2 border-jade/40 pl-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <p className="font-sans text-sm font-medium text-ink">{use.category}</p>
                    <EvidenceBadge level={use.evidence_level} size="sm" />
                  </div>
                  <p className="font-sans text-sm text-ink/65 leading-relaxed">{use.description}</p>
                </div>
              </div>
            ))}
          {plant.uses.filter((u) => u.evidence_level !== "traditional_use").length === 0 && (
            <p className="font-sans text-sm text-ink/40 italic">
              No clinical or scientific studies on record for this specimen.
            </p>
          )}
        </div>

        {/* Properties */}
        {plant.properties.length > 0 && (
          <div className="mt-6">
            <p className="font-sans text-xs tracking-wider uppercase text-ink/40 mb-3">
              Documented properties
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {plant.properties.map((prop) => (
                <div key={prop.id} className="card-parchment p-3">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <p className="font-sans text-xs font-medium text-ink">{prop.property}</p>
                    <EvidenceBadge level={prop.evidence_level} size="sm" />
                  </div>
                  <p className="font-sans text-xs text-ink/60 leading-relaxed">
                    {prop.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Section>

      {/* ── Safety ───────────────────────────────────────── */}
      <Section title="Safety & Interactions" accent="text-imperial-red border-imperial-red/20">
        {plant.safety.map((s) => (
          <div key={s.id} className="space-y-3">
            {s.warning && (
              <div className="p-4 bg-imperial-red/5 border border-imperial-red/15">
                <p className="font-sans text-xs tracking-wider uppercase text-imperial-red mb-1">
                  Warning
                </p>
                <p className="font-sans text-sm text-ink/70 leading-relaxed">{s.warning}</p>
              </div>
            )}
            {s.interaction && (
              <div className="p-4 bg-muted-gold/5 border border-muted-gold/15">
                <p className="font-sans text-xs tracking-wider uppercase text-muted-gold mb-1">
                  Drug Interactions
                </p>
                <p className="font-sans text-sm text-ink/70 leading-relaxed">{s.interaction}</p>
              </div>
            )}
            {s.contraindication && (
              <div className="p-4 bg-plum/5 border border-plum/15">
                <p className="font-sans text-xs tracking-wider uppercase text-plum mb-1">
                  Contraindications
                </p>
                <p className="font-sans text-sm text-ink/70 leading-relaxed">
                  {s.contraindication}
                </p>
              </div>
            )}
          </div>
        ))}
        {plant.safety.length === 0 && (
          <p className="font-sans text-sm text-ink/40 italic">
            No specific safety concerns recorded. This does not mean the plant is without risk.
          </p>
        )}
      </Section>

      {/* ── Sources ──────────────────────────────────────── */}
      <Section title="Sources & References">
        <ul className="space-y-3" role="list">
          {plant.sources.map((src) => (
            <li key={src.id} className="flex items-start gap-3">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-muted-gold flex-shrink-0" aria-hidden="true" />
              <div>
                <a
                  href={src.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm text-jade hover:underline"
                >
                  {src.source_name}
                </a>
                <p className="font-sans text-xs text-ink/40 mt-0.5 uppercase tracking-wider">
                  {src.source_type}
                  {src.publication_date && ` · ${new Date(src.publication_date).getFullYear()}`}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── Back link ────────────────────────────────────── */}
      <div className="mt-16 pt-8 border-t border-muted-gold/20">
        <Link
          href="/herbarium"
          className="font-sans text-sm text-ink/50 hover:text-jade transition-colors uppercase tracking-wider"
        >
          ← Back to Herbarium
        </Link>
      </div>
    </article>
  );
}
