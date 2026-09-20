import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = { title: "Ask Maomao — MAOMAO" };

export default function AskPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 min-h-screen max-w-7xl mx-auto px-6 lg:px-8">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-gold mb-3">
          Stage 8–9 — coming next
        </p>
        <h1 className="font-serif text-5xl font-light text-ink">Ask Maomao</h1>
        <p className="font-sans text-sm text-ink/60 mt-4 max-w-md">
          RAG-based Q&amp;A — answers grounded in retrieved Supabase records, never hallucinated.
          Built in Stages 8–9.
        </p>
      </main>
      <Footer />
    </>
  );
}
