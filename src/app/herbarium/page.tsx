import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HerbariumGrid from "@/components/herbarium/HerbariumGrid";
import { PLANTS } from "@/data/plants";

export const metadata = {
  title: "Herbarium — MAOMAO",
  description: "Browse 20 hand-curated botanical specimens. Search by name, family, or property.",
};

export default function HerbariumPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 min-h-screen">
        {/* Page header */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-gold mb-3">
            The Collection
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,6vw,5rem)] font-light text-ink mb-4">
            The Herbarium
          </h1>
          <p className="font-sans text-sm text-ink/60 max-w-lg leading-relaxed">
            Twenty hand-curated specimens, documented from NIH/NCCIH, PubMed, Kew POWO, and USDA.
            Every use is labelled by evidence level — traditional, preliminary, or established.
          </p>
          <hr className="ink-rule mt-8" />
        </div>

        {/* Grid */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <HerbariumGrid plants={PLANTS} />
        </div>
      </main>
      <Footer />
    </>
  );
}
