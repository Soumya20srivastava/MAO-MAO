import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = { title: "Explore — MAOMAO" };

export default function ExplorePage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 min-h-screen max-w-7xl mx-auto px-6 lg:px-8">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-gold mb-3">
          Stage 10 — coming next
        </p>
        <h1 className="font-serif text-5xl font-light text-ink">Explore</h1>
        <p className="font-sans text-sm text-ink/60 mt-4 max-w-md">
          Browse plants by topic — digestion, calming, aromatic, toxic plants and more.
          Built in Stage 10.
        </p>
      </main>
      <Footer />
    </>
  );
}
