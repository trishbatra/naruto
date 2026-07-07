import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NinjaBackground from "@/components/NinjaBackground";
import RasenganProvider from "@/components/rasengan/RasenganProvider";
import MakerExperience from "@/components/maker/MakerExperience";

export const metadata: Metadata = {
  title: "Fan Maker - NARUTO",
  description:
    "Create shrine-style Naruto fan previews: ninja cards, team posters, and animated jutsu scenes.",
};

export default function MakerPage() {
  return (
    <RasenganProvider>
      <NinjaBackground />
      <Navbar />
      <main className="relative z-10">
        <MakerExperience />
      </main>
      <Footer />
    </RasenganProvider>
  );
}
