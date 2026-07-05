"use client";

import Link from "next/link";
import { ROSTER } from "./pixel/roster";
import CharacterCard from "./pixel/CharacterCard";
import PixelStyles from "./pixel/PixelStyles";
import SectionTitle from "./SectionTitle";
import ScrollReveal from "./ScrollReveal";

// preview the first 10 on the home page; the rest live on /shinobi
const PREVIEW = ROSTER.slice(0, 10);

export default function CharactersSection() {
  return (
    <section id="shinobi" className="relative z-10 mx-auto max-w-6xl px-5 py-28">
      <PixelStyles />
      <SectionTitle
        kanji="SHINOBI"
        title="The Shinobi"
        sub="Hand-drawn pixel shinobi. Hover to bring one to life."
      />

      <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {PREVIEW.map((c, i) => (
          <ScrollReveal key={c.id} delay={(i % 5) * 0.07}>
            <CharacterCard c={c} />
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={0.1} className="mt-12 flex justify-center">
        <Link
          href="/shinobi"
          data-rasengan-target
          className="group flex items-center gap-3 border border-vermillion/50 bg-vermillion/10 px-8 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-vermillion-bright transition-colors hover:bg-vermillion/20"
        >
          <span className="font-kanji text-xs tracking-normal">ALL</span>
          Enter the Shinobi Archive
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </ScrollReveal>
    </section>
  );
}
