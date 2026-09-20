export default function EvidencePillar() {
  const levels = [
    {
      label: "Traditional Use",
      color: "bg-dusty-rose",
      textColor: "text-dusty-rose",
      description:
        "Recorded in historical or ethnobotanical sources. Cultural practice — not a clinical claim.",
    },
    {
      label: "Preliminary Evidence",
      color: "bg-muted-gold",
      textColor: "text-muted-gold",
      description:
        "Early or in vitro studies suggest an effect. Promising, but not yet replicated at scale.",
    },
    {
      label: "Established Evidence",
      color: "bg-jade",
      textColor: "text-jade",
      description:
        "Supported by multiple peer-reviewed human studies. Still not a substitute for clinical care.",
    },
  ];

  return (
    <section
      className="max-w-7xl mx-auto px-6 lg:px-8 py-24"
      aria-labelledby="evidence-heading"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left — copy */}
        <div>
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-gold mb-3">
            How we handle evidence
          </p>
          <h2
            id="evidence-heading"
            className="font-serif text-[clamp(1.8rem,4vw,3rem)] font-light text-ink mb-6"
          >
            Traditional use is not the same as clinical proof.
          </h2>
          <p className="font-sans text-sm text-ink/60 leading-relaxed mb-4">
            Every use, property, and claim in MAOMAO is tagged with its evidence
            level — so you always know whether you&rsquo;re reading centuries of
            folk wisdom or a randomised controlled trial.
          </p>
          <p className="font-sans text-sm text-ink/60 leading-relaxed">
            Sources are stored alongside each record: NIH/NCCIH, PubMed,
            Kew POWO, USDA. Nothing is invented, and the AI never fills gaps
            with training data alone.
          </p>
        </div>

        {/* Right — evidence tier cards */}
        <div className="flex flex-col gap-4">
          {levels.map(({ label, color, textColor, description }) => (
            <div
              key={label}
              className="card-parchment p-5 flex gap-4 items-start border-accent-gold"
            >
              <span
                className={`mt-1 w-2.5 h-2.5 rounded-full flex-shrink-0 ${color}`}
                aria-hidden="true"
              />
              <div>
                <p className={`font-sans text-xs tracking-wider uppercase font-medium mb-1 ${textColor}`}>
                  {label}
                </p>
                <p className="font-sans text-sm text-ink/60 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
