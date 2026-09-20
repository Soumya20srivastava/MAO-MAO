import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PlantProfile from "@/components/herbarium/PlantProfile";
import { getPlantBySlug } from "@/lib/plants";
import { PLANTS } from "@/data/plants";

interface Props {
  params: { plant: string };
}

// Pre-render all 20 slugs at build time; others are on-demand
export function generateStaticParams() {
  return PLANTS.map((p) => ({ plant: p.slug }));
}

export const revalidate = 3600;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const plant = await getPlantBySlug(params.plant);
  if (!plant) return { title: "Not found — MAOMAO" };
  return {
    title: `${plant.common_name} (${plant.scientific_name}) — MAOMAO Herbarium`,
    description: plant.description.slice(0, 160),
  };
}

export default async function PlantProfilePage({ params }: Props) {
  const plant = await getPlantBySlug(params.plant);
  if (!plant) notFound();

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 min-h-screen">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <PlantProfile plant={plant} />
        </div>
      </main>
      <Footer />
    </>
  );
}
