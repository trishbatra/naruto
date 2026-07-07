"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NinjaBackground from "@/components/NinjaBackground";
import RasenganProvider from "@/components/rasengan/RasenganProvider";
import PixelStyles from "@/components/pixel/PixelStyles";
import { BrushStroke } from "@/components/icons";
import DefenseGame from "@/components/games/defense/DefenseGame";
import { useDefense } from "@/games/defense/useDefense";

export default function DefensePage() {
  const game = useDefense();

  return (
    <RasenganProvider>
      <NinjaBackground />
      <Navbar />
      <PixelStyles />

      <main className="relative z-10 mx-auto max-w-5xl px-5 pb-24 pt-32">
        <div className="mb-12 text-center">
          <p className="font-kanji text-sm tracking-[0.6em] text-vermillion-bright">召</p>
          <h1 className="font-display mt-3 text-4xl font-semibold uppercase tracking-[0.12em] text-foreground sm:text-5xl">
            Summoning Sealing Defense
          </h1>
          <BrushStroke className="mx-auto mt-4 h-2.5 w-56 text-vermillion/70" />
        </div>

        <DefenseGame game={game} />

        <div className="mt-16 text-center">
          <Link
            href="/games"
            data-rasengan-target
            className="inline-flex items-center gap-2 border border-gold-dim/40 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.3em] text-foreground/70 transition-colors hover:border-vermillion-bright hover:text-vermillion-bright"
          >
            ← All games
          </Link>
        </div>
      </main>

      <Footer />
    </RasenganProvider>
  );
}
