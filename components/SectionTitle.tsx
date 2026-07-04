"use client";

import ScrollReveal from "./ScrollReveal";
import { BrushStroke } from "./icons";

export default function SectionTitle({
  kanji,
  title,
  sub,
}: {
  kanji: string;
  title: string;
  sub?: string;
}) {
  return (
    <ScrollReveal className="text-center">
      <p className="font-kanji text-sm tracking-[0.6em] text-vermillion-bright">
        {kanji}
      </p>
      <h2 className="font-display mt-3 text-4xl font-semibold uppercase tracking-[0.15em] text-foreground sm:text-5xl">
        {title}
      </h2>
      <BrushStroke className="mx-auto mt-4 h-2.5 w-56 text-vermillion/70" />
      {sub && (
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-foreground/50">
          {sub}
        </p>
      )}
    </ScrollReveal>
  );
}
