import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = { title: "About & Sources — MAOMAO" };

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 min-h-screen max-w-3xl mx-auto px-6 lg:px-8">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-gold mb-3">
          Transparency
        </p>
        <h1 className="font-serif text-5xl font-light text-ink mb-8">About & Sources</h1>

        <div className="prose font-sans text-ink/70 text-sm leading-relaxed space-y-6">
          <p>
            MAOMAO is an educational botanical apothecary built as an independent project.
            Every plant record is sourced from peer-reviewed or authoritative botanical databases.
            No content is AI-generated from model training data alone.
          </p>

          <h2 className="font-serif text-2xl font-light text-ink mt-8 mb-2">Primary Sources</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>NIH National Center for Complementary and Integrative Health (NCCIH)</li>
            <li>PubMed / MEDLINE (peer-reviewed research)</li>
            <li>Kew Royal Botanic Gardens — Plants of the World Online (POWO)</li>
            <li>USDA Plants Database</li>
          </ul>

          <h2 className="font-serif text-2xl font-light text-ink mt-8 mb-2">Disclaimer</h2>
          <p>
            All content is for educational purposes only and does not constitute medical advice,
            diagnosis, or treatment recommendations. Always consult a qualified healthcare
            professional before using any herbal or plant-based remedy.
          </p>

          <h2 className="font-serif text-2xl font-light text-ink mt-8 mb-2">Technology</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Next.js 14 (App Router) + TypeScript</li>
            <li>Supabase (Postgres + Auth)</li>
            <li>PlantNet API for specimen identification</li>
            <li>Anthropic Claude for RAG-based Q&amp;A</li>
            <li>Deployed on Vercel</li>
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
