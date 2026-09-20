import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = { title: "Plant Profile — MAOMAO" };

interface Props {
  params: { plant: string };
}

export default function PlantProfilePage({ params }: Props) {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 min-h-screen max-w-7xl mx-auto px-6 lg:px-8">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-gold mb-3">
          Stage 3 — coming next
        </p>
        <h1 className="font-serif text-5xl font-light text-ink capitalize">
          {params.plant.replace(/-/g, " ")}
        </h1>
        <p className="font-sans text-sm text-ink/60 mt-4">
          Full specimen profile page — built in Stage 3.
        </p>
      </main>
      <Footer />
    </>
  );
}
