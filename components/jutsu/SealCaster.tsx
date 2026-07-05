"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { playFizzle, playSealTick } from "../rasengan/sound";

const ZODIAC = [
  "RAT", "OX", "TGR", "RBT", "DRG", "SNK",
  "HRS", "RAM", "MNK", "BRD", "DOG", "BOR",
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Weave the hand seals: tap the palette in the exact order shown up top.
 * Correct seals light and climb a rising chime; a wrong seal fizzles and resets
 * the sequence. Completing it fires `onComplete`.
 */
export default function SealCaster({
  signs,
  accent = "#ef7d1a",
  onComplete,
}: {
  signs: string[];
  accent?: string;
  onComplete: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);

  // palette = the required seals plus a few decoys, fixed for this attempt
  const palette = useMemo(() => {
    const need = Array.from(new Set(signs));
    const decoys = shuffle(ZODIAC.filter((z) => !need.includes(z)));
    const wanted = Math.min(9, Math.max(6, need.length + 3));
    const tiles = [...need];
    for (const d of decoys) {
      if (tiles.length >= wanted) break;
      tiles.push(d);
    }
    return shuffle(tiles);
  }, [signs]);

  const tap = (seal: string) => {
    if (seal === signs[progress]) {
      const next = progress + 1;
      playSealTick(progress);
      setWrong(null);
      if (next >= signs.length) {
        setProgress(0);
        onComplete();
      } else {
        setProgress(next);
      }
    } else {
      playFizzle();
      setWrong(seal);
      setProgress(0);
      window.setTimeout(() => setWrong(null), 350);
    }
  };

  return (
    <div className="mt-4 rounded border border-gold-dim/25 bg-black/30 p-3">
      {/* target sequence */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-[9px] uppercase tracking-[0.25em] text-foreground/40">
          Weave
        </span>
        {signs.map((s, i) => {
          const done = i < progress;
          const current = i === progress;
          return (
            <span
              key={i}
              className="font-kanji grid h-7 px-1.5 place-items-center rounded-sm border text-[9px] transition-all"
              style={{
                borderColor: done ? accent : "rgba(122,106,72,0.4)",
                background: done ? accent : "transparent",
                color: done ? "#100c06" : current ? accent : "rgba(239,230,212,0.4)",
                boxShadow: current ? `0 0 10px ${accent}` : "none",
              }}
            >
              {s}
            </span>
          );
        })}
      </div>

      {/* palette */}
      <div className="mt-3 grid grid-cols-5 gap-1.5 sm:grid-cols-6">
        {palette.map((seal, i) => (
          <motion.button
            key={`${seal}-${i}`}
            type="button"
            onClick={() => tap(seal)}
            whileTap={{ scale: 0.86 }}
            animate={wrong === seal ? { x: [0, -4, 4, -3, 3, 0] } : {}}
            transition={{ duration: 0.3 }}
            className="font-kanji grid aspect-square place-items-center rounded-sm border border-gold-dim/30 bg-ink text-[10px] text-foreground/80 transition-colors hover:border-vermillion-bright hover:text-vermillion-bright"
            style={
              wrong === seal
                ? { borderColor: "#c2352a", color: "#ff8f33" }
                : undefined
            }
          >
            {seal}
          </motion.button>
        ))}
      </div>

      <p className="mt-2 text-center text-[9px] uppercase tracking-[0.25em] text-foreground/30">
        tap the seals in order
      </p>
    </div>
  );
}
