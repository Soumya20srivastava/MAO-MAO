import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { getAllPlants } from "@/lib/plants";

interface Props {
  params: { topic: string };
}

const TOPIC_LABELS: Record<string, string> = {
  calming: "Calming",
  digestive: "Digestive",
  "anti-inflammatory": "Anti-inflammatory",
  aromatic: "Aromatic",
  immune: "Immune Support",
  sleep: "Sleep",
  adaptogen: "Adaptogens",
  topical: "Topical & Skin",
  culinary: "Culinary Herbs",
  cardiovascular: "Cardiovascular",
  respiratory: "Respiratory",
  antimicrobial: "Antimicrobial",
  antioxidant: "Antioxidant",
  cognitive: "Cognitive",
  metabolic: "Metabolic",
  nutritive: "Nutritive",
  diuretic: "Diuretic",
  "oral health": "Oral Health",
  "women's health": "Women's Health",
  liver: "Liver",
  analgesic: "Analgesic",
  skin: "Skin",
  dental: "Dental",
  energy: "Energy",
  circulatory: "Circulatory",
};

export const revalidate = 3600;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const label = TOPIC_LABELS[params.topic] ?? params.topic;
  return {
    title: `${label} Plants — MAOMAO Herbarium`,
    description: `Browse plants in the ${label} category from the MAOMAO botanical herbarium.`,
  };
}

export default async function TopicPage({ params }: Props) {
  const allPlants = await getAllPlants();
  const topic = decodeURIComponent(params.topic);
  const plants = allPlants.filter((p) => p.tags.includes(topic));

  if (plants.length === 0) notFound();

  const label = TOPIC_LABELS[topic] ?? topic;

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8 font-sans text-xs text-ink/40 uppercase tracking-wider" aria-label="Breadcrumb">
            <Link href="/explore" className="hover:text-jade transition-colors">Explore</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-ink/60">{label}</span>
          </nav>

          <div className="mb-12">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-gold mb-3">
              Topic
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,6vw,5rem)] font-light text-ink mb-4">
              {label}
            </h1>
            <p className="font-sans text-sm text-ink/60">
              {plants.length} {plants.length === 1 ? "specimen" : "specimens"} in this category
            </p>
            <hr className="ink-rule mt-8" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {plants.map((plant) => (
              <Link
                key={plant.id}
                href={`/herbarium/${plant.slug}`}
                className="group card-parchment p-6 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
              >
                {/* SVG placeholder */}
                <div className="flex items-center justify-center h-24 mb-4 border border-muted-gold/10">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="text-jade/30 group-hover:text-jade/50 transition-colors" aria-hidden="true">
                    <ellipse cx="20" cy="20" rx="12" ry="17" stroke="currentColor" strokeWidth="1" />
                    <line x1="20" y1="3" x2="20" y2="37" stroke="currentColor" strokeWidth="0.8" />
                    <path d="M20 11 Q27 15 24 20 Q18 15 20 11Z" fill="currentColor" opacity="0.5" />
                    <path d="M20 11 Q13 15 16 20 Q22 15 20 11Z" fill="currentColor" opacity="0.35" />
                  </svg>
                </div>
                <div className="flex flex-wrap gap-1 mb-2">
                  {plant.tags.filter((t) => t !== topic).slice(0, 2).map((t) => (
                    <span key={t} className="font-sans text-[9px] uppercase tracking-wider px-1.5 py-0.5 bg-jade/10 text-jade">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="font-serif text-lg font-light text-ink group-hover:text-jade transition-colors mb-0.5">
                  {plant.common_name}
                </h3>
                <p className="font-sans text-xs italic text-ink/50 mb-2">{plant.scientific_name}</p>
                <p className="font-sans text-xs text-ink/55 leading-relaxed line-clamp-2">
                  {plant.description}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/explore"
              className="font-sans text-sm text-ink/50 hover:text-jade transition-colors uppercase tracking-wider"
            >
              ← Back to Explore
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
