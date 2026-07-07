import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NinjaBackground from "@/components/NinjaBackground";
import PixelParade from "@/components/PixelParade";
import RasenganProvider from "@/components/rasengan/RasenganProvider";
import StoryExperience from "@/components/story/StoryExperience";

export const metadata: Metadata = {
  title: "Manga Scroll Story - NARUTO",
  description:
    "A cinematic tribute story mode with animated Naruto manga panels, choices, and jutsu moments.",
};

export default function StoryPage() {
  return (
    <RasenganProvider>
      <NinjaBackground />
      <PixelParade />
      <Navbar />
      <main className="relative z-10">
        <StoryExperience />
      </main>
      <Footer />
    </RasenganProvider>
  );
}
