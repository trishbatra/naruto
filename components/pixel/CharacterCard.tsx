"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PixelNinja from "./PixelNinja";
import { CharMeta } from "./roster";

export default function CharacterCard({ c }: { c: CharMeta }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      tabIndex={0}
      className="group relative flex h-full flex-col items-center overflow-hidden border bg-ink px-4 pb-5 pt-8 text-center outline-none transition-all duration-300"
      style={{
        borderColor: hover ? c.accent : "rgba(122,106,72,0.22)",
        boxShadow: hover ? `0 0 30px ${c.accent}33` : "none",
      }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(ellipse at 50% 100%, ${c.accent}33, transparent 70%)`,
        }}
      />
      <span
        aria-hidden
        className="font-kanji pointer-events-none absolute -bottom-3 right-1 select-none text-6xl leading-none text-foreground/[0.04]"
      >
        忍
      </span>

      <div className="relative grid h-[150px] place-items-end">
        <PixelNinja id={c.id} scale={11} active={hover} anim={c.anim} />
      </div>

      <h3 className="font-display mt-4 text-base font-semibold tracking-wide text-foreground">
        {c.name}
      </h3>
      <p className="font-kanji text-[11px] tracking-[0.15em] text-foreground/35">
        {c.jp}
      </p>

      <motion.div
        initial={false}
        animate={{ height: hover ? "auto" : 0, opacity: hover ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="w-full overflow-hidden"
      >
        <div className="rule-gold my-3" />
        <p className="text-[10px] uppercase tracking-[0.2em] text-foreground/45">
          {c.village}
        </p>
        <p
          className="mt-1 text-xs font-semibold uppercase tracking-[0.15em]"
          style={{ color: c.accent }}
        >
          {c.jutsu}
        </p>
      </motion.div>
    </div>
  );
}
