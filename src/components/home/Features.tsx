import Link from "next/link";
import { cn } from "@/lib/utils";

const features = [
  {
    href: "/identify",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="14" cy="14" r="9" stroke="currentColor" strokeWidth="1.5" />
        <line x1="21" y1="21" x2="28" y2="28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M14 8 C14 8 18 11 18 14 C18 17 14 20 14 20 C14 20 10 17 10 14 C10 11 14 8 14 8Z" fill="currentColor" opacity="0.2" />
        <line x1="14" y1="8" x2="14" y2="20" stroke="currentColor" strokeWidth="0.8" />
        <line x1="10" y1="14" x2="18" y2="14" stroke="currentColor" strokeWidth="0.8" />
      </svg>
    ),
    title: "Identify a Specimen",
    description:
      "Upload a photograph and our identification engine cross-references against verified botanical records — returning the species, confidence score, and full profile.",
    cta: "Identify now",
    accent: "text-jade border-jade",
  },
  {
    href: "/ask",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M4 6h24v16H18l-6 5v-5H4V6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="9" y1="12" x2="23" y2="12" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        <line x1="9" y1="16" x2="18" y2="16" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
    title: "Ask Maomao",
    description:
      "Ask anything about plants — traditional uses, safety, interactions, properties. Answers are assembled from retrieved database records, never invented by the AI.",
    cta: "Ask a question",
    accent: "text-plum border-plum",
  },
  {
    href: "/herbarium",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="24" height="24" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 26 C16 26 10 20 10 14 C10 10 13 8 16 8 C19 8 22 10 22 14 C22 20 16 26 16 26Z" fill="currentColor" opacity="0.15" stroke="currentColor" strokeWidth="1" />
        <line x1="16" y1="8" x2="16" y2="26" stroke="currentColor" strokeWidth="0.8" />
        <path d="M16 14 Q20 12 21 16" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" opacity="0.6" />
        <path d="M16 18 Q12 16 11 20" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" opacity="0.6" />
      </svg>
    ),
    title: "Browse the Herbarium",
    description:
      "Twenty hand-curated species to start — each with traditional uses, scientific evidence levels, safety information, and cited sources.",
    cta: "Enter herbarium",
    accent: "text-muted-gold border-muted-gold",
  },
];

export default function Features() {
  return (
    <section
      className="bg-jade-deep/5 border-y border-muted-gold/15 py-24 reveal-up"
      aria-labelledby="features-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-gold mb-3">
            What you can do
          </p>
          <h2
            id="features-heading"
            className="font-serif text-[clamp(1.8rem,4vw,3rem)] font-light text-ink"
          >
            The Apothecary at your service
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map(({ href, icon, title, description, cta, accent }) => (
            <Link
              key={href}
              href={href}
              className="group block card-parchment p-8 hover:shadow-md transition-shadow duration-300"
            >
              <div className={cn("mb-5", accent)}>{icon}</div>
              <h3 className="font-serif text-xl font-light text-ink mb-3">{title}</h3>
              <p className="font-sans text-sm text-ink/60 leading-relaxed mb-6">
                {description}
              </p>
              <span
                className={cn(
                  "inline-block font-sans text-xs tracking-wider uppercase border-b pb-0.5 transition-colors duration-200",
                  accent
                )}
              >
                {cta} →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
