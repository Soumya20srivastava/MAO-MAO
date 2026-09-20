import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import IdentifyUploader from "@/components/identify/IdentifyUploader";

export const metadata = {
  title: "Identify a Specimen — MAOMAO",
  description:
    "Upload a plant photograph and get species candidates with confidence scores, cross-referenced against our herbarium.",
};

export default function IdentifyPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-2xl mx-auto text-center mb-12">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-gold mb-3">
              Specimen Identification
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,6vw,4.5rem)] font-light text-ink mb-4">
              Identify a Plant
            </h1>
            <p className="font-sans text-sm text-ink/60 leading-relaxed">
              Upload a photograph and the identification engine cross-references against PlantNet&apos;s
              database of millions of specimens. Best candidates are then matched against our
              curated herbarium.
            </p>
            <hr className="ink-rule mt-8" />
          </div>

          {/* Uploader */}
          <IdentifyUploader />

          {/* Tips */}
          <div className="max-w-2xl mx-auto mt-16">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-gold mb-4">
              Photography tips
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { tip: "Focus on a single leaf, flower, or bark detail — not the whole plant from a distance." },
                { tip: "Natural daylight works best. Avoid shadows falling directly across the specimen." },
                { tip: "Include scale if possible — a coin or hand gives the algorithm useful context." },
              ].map(({ tip }, i) => (
                <div key={i} className="card-parchment p-4">
                  <p className="font-sans text-[10px] tracking-wider uppercase text-muted-gold mb-2">
                    Tip {i + 1}
                  </p>
                  <p className="font-sans text-xs text-ink/60 leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
