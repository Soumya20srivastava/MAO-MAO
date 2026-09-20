import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AskInterface from "@/components/ask/AskInterface";

export const metadata = {
  title: "Ask Maomao — MAOMAO",
  description:
    "Ask anything about plants — uses, safety, evidence, interactions. Answers grounded in real botanical database records.",
};

export default function AskPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-gold mb-3">
              The Apothecary
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,6vw,4.5rem)] font-light text-ink mb-4">
              Ask Maomao
            </h1>
            <p className="font-sans text-sm text-ink/60 leading-relaxed max-w-xl mx-auto">
              Every answer is assembled from retrieved botanical records — traditional uses are
              distinguished from clinical evidence. The AI never invents information.
            </p>
            <hr className="ink-rule mt-8" />
          </div>
          <AskInterface />
        </div>
      </main>
      <Footer />
    </>
  );
}
