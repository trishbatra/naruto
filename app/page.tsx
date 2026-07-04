import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CharactersSection from "@/components/CharactersSection";
import VillagesSection from "@/components/VillagesSection";
import JutsuSection from "@/components/JutsuSection";
import WisdomSection from "@/components/WisdomSection";
import Footer from "@/components/Footer";
import NinjaBackground from "@/components/NinjaBackground";
import PixelParade from "@/components/PixelParade";
import RasenganProvider from "@/components/rasengan/RasenganProvider";

export default function Home() {
  return (
    <RasenganProvider>
      <NinjaBackground />
      <PixelParade />
      <Navbar />
      <main className="relative">
        <Hero />
        <CharactersSection />
        <VillagesSection />
        <JutsuSection />
        <WisdomSection />
      </main>
      <Footer />
    </RasenganProvider>
  );
}
