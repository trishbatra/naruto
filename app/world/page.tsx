import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NinjaBackground from "@/components/NinjaBackground";
import PixelParade from "@/components/PixelParade";
import RasenganProvider from "@/components/rasengan/RasenganProvider";
import WorldExperience from "@/components/world/WorldExperience";

export const metadata: Metadata = {
  title: "Five Nations World Map - NARUTO",
  description:
    "Explore a stylized Naruto world map with village crests, weather ambience, kage notes, and notable shinobi.",
};

export default function WorldPage() {
  return (
    <RasenganProvider>
      <NinjaBackground />
      <PixelParade />
      <Navbar />
      <main className="relative z-10">
        <WorldExperience />
      </main>
      <Footer />
    </RasenganProvider>
  );
}
