import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import FeaturedSpecimens from "@/components/home/FeaturedSpecimens";
import Features from "@/components/home/Features";
import EvidencePillar from "@/components/home/EvidencePillar";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <FeaturedSpecimens />
        <EvidencePillar />
      </main>
      <Footer />
    </>
  );
}
