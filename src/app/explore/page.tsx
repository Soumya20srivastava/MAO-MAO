import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { getAllPlants } from "@/lib/plants";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Explore — MAOMAO",
  description: "Browse plants by topic — digestion, calming, aromatic, immune support and more.",
};

export const revalidate = 3600;

const TOPICS = [
  {
    tag: "calming",
    label: "Calming",
    description: "Plants traditionally used to ease anxiety, stress, and restlessness.",
    color: "border-plum/40 hover:border-plum",
    dot: "bg-plum",
    textColor: "text-plum",
  },
  {
    tag: "digestive",
    label: "Digestive",
    description: "Herbs for nausea, bloating, cramps, and overall gut comfort.",
    color: "border-jade/40 hover:border-jade",
    dot: "bg-jade",
    textColor: "text-jade",
  },
  {
    tag: "anti-inflammatory",
    label: "Anti-inflammatory",
    description: "Plants with studied anti-inflammatory properties — traditional and modern.",
    color: "border-muted-gold/40 hover:border-muted-gold",
    dot: "bg-muted-gold",
    textColor: "text-muted-gold",
  },
  {
    tag: "aromatic",
    label: "Aromatic",
    description: "Fragrant herbs prized for their essential oils and sensory qualities.",
    color: "border-dusty-rose/40 hover:border-dusty-rose",
    dot: "bg-dusty-rose",
    textColor: "text-dusty-rose",
  },
  {
    tag: "immune",
    label: "Immune Support",
    description: "Plants used to support and modulate the immune response.",
    color: "border-jade-deep/40 hover:border-jade-deep",
    dot: "bg-jade-deep",
    textColor: "text-jade-deep",
  },
  {
    tag: "sleep",
    label: "Sleep",
    description: "Herbs associated with improved sleep quality and relaxation at night.",
    color: "border-plum/40 hover:border-plum",
    dot: "bg-plum/60",
    textColor: "text-plum",
  },
  {
    tag: "adaptogen",
    label: "Adaptogens",
    description: "Plants classified as adaptogens — traditionally used to support resilience to stress.",
    color: "border-imperial-red/40 hover:border-imperial-red",
    dot: "bg-imperial-red",
    textColor: "text-imperial-red",
  },
  {
    tag: "topical",
    label: "Topical & Skin",
    description: "Plants applied externally for wound healing, skin conditions, and cosmetic use.",
    color: "border-muted-gold/40 hover:border-muted-gold",
    dot: "bg-muted-gold/70",
    textColor: "text-muted-gold",
  },
  {
    tag: "culinary",
    label: "Culinary Herbs",
    description: "Everyday kitchen herbs with documented medicinal properties beyond flavour.",
    color: "border-jade/40 hover:border-jade",
    dot: "bg-jade/60",
    textColor: "text-jade",
  },
];

export default async function ExplorePage() {
  const allPlants = await getAllPlants();

  // Count plants per tag
  const tagCounts: Record<string, number> = {};
  for (const plant of allPlants) {
    for (const tag of plant.tags) {
      tagCounts[tag] = (tagCounts[tag] ?? 0) + 1;
    }
  }

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-gold mb-3">
              Browse by topic
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,6vw,5rem)] font-light text-ink mb-4">
              Explore
            </h1>
            <p className="font-sans text-sm text-ink/60 max-w-lg leading-relaxed">
              Browse the herbarium by theme. Each category pulls together plants sharing a
              traditional or evidenced use — click any card to see the specimens.
            </p>
            <hr className="ink-rule mt-8" />
          </div>

          {/* Topic grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {TOPICS.map((topic) => {
              const count = tagCounts[topic.tag] ?? 0;
              return (
                <Link
                  key={topic.tag}
                  href={`/explore/${topic.tag}`}
                  className={cn(
                    "group card-parchment p-6 border-l-4 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5",
                    topic.color
                  )}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className={cn("w-2 h-2 rounded-full flex-shrink-0", topic.dot)} aria-hidden="true" />
                    <p className={cn("font-sans text-xs tracking-wider uppercase font-medium", topic.textColor)}>
                      {topic.label}
                    </p>
                    <span className="ml-auto font-sans text-xs text-ink/30">
                      {count} {count === 1 ? "plant" : "plants"}
                    </span>
                  </div>
                  <p className="font-sans text-sm text-ink/65 leading-relaxed">
                    {topic.description}
                  </p>
                  <p className={cn("font-sans text-xs uppercase tracking-wider mt-4 opacity-0 group-hover:opacity-100 transition-opacity", topic.textColor)}>
                    Browse →
                  </p>
                </Link>
              );
            })}
          </div>

          {/* All plants preview */}
          <div>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-ink/40 mb-6">
              All {allPlants.length} specimens
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {allPlants.map((plant) => (
                <Link
                  key={plant.id}
                  href={`/herbarium/${plant.slug}`}
                  className="group p-3 border border-muted-gold/15 hover:border-jade/40 transition-colors duration-150"
                >
                  <p className="font-serif text-sm font-light text-ink group-hover:text-jade transition-colors leading-snug">
                    {plant.common_name}
                  </p>
                  <p className="font-sans text-[10px] italic text-ink/40 mt-0.5 truncate">
                    {plant.scientific_name}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
