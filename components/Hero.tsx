"use client";

import { motion } from "framer-motion";
import PixelDuel from "./PixelDuel";

import { useSettings } from "./useSettings";

const fadeUp = {
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
};

export default function Hero() {
  const [settings, set] = useSettings();
  const currentEffect = settings.clickEffect || "rasengan";

  return (
    <section
      id="home"
      className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-16 pt-28 lg:grid-cols-[1.05fr_1fr]"
    >




      {/* ---- left: content ---- */}
      <div className="relative z-10 order-2 lg:order-1">
        <motion.div
          {...fadeUp}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="flex items-center gap-3"
        >
          <span className="hanko h-9 w-9 text-xs font-semibold flex items-center justify-center">NIN</span>
          <span className="text-xs uppercase tracking-[0.35em] text-gold">
            Hidden Leaf · Fan Shrine
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="font-display mt-7 text-7xl font-semibold leading-[0.95] tracking-[0.08em] text-foreground sm:text-8xl lg:text-[8.5rem]"
        >
          NARU<span className="text-vermillion-bright">TO</span>
        </motion.h1>

        <motion.p
          {...fadeUp}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="font-kanji mt-3 text-lg tracking-[0.25em] text-foreground/45"
        >
          Uzumaki Naruto
        </motion.p>

        <motion.div
          {...fadeUp}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="rule-gold mt-7 w-64"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-10 text-xs tracking-wide text-foreground/40"
        >
          scroll to explore · click anywhere — the chakra answers
        </motion.p>

        {/* Click Effect Selector */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mt-6 flex flex-wrap gap-2 justify-center lg:justify-start"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] text-foreground/30 self-center mr-2">Click Effect:</span>
          {(["rasengan", "chidori", "sharingan"] as const).map((eff) => {
            const active = currentEffect === eff;
            const labels = {
              rasengan: "Rasengan 螺旋",
              chidori: "Chidori 千鳥",
              sharingan: "Sharingan 写輪",
            };
            const activeColors = {
              rasengan: "border-[#4dc3ff] text-[#4dc3ff] shadow-[0_0_12px_rgba(77,195,255,0.35)]",
              chidori: "border-[#7dd3fc] text-[#7dd3fc] shadow-[0_0_12px_rgba(125,211,252,0.35)]",
              sharingan: "border-[#ef4444] text-[#ef4444] shadow-[0_0_12px_rgba(239,68,68,0.35)]",
            };

            return (
              <button
                key={eff}
                onClick={() => set("clickEffect", eff)}
                className={`px-3 py-1.5 rounded-lg border text-[10px] font-semibold uppercase tracking-wider transition-all cursor-pointer bg-black/20 outline-none ${
                  active
                    ? activeColors[eff]
                    : "border-gold-dim/20 text-foreground/50 hover:border-gold-dim/60 hover:text-foreground/80"
                }`}
              >
                {labels[eff]}
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* ---- right: the endless rival duel ---- */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 order-1 mx-auto w-full max-w-lg lg:order-2"
      >
        <PixelDuel />
      </motion.div>

      {/* scroll hint */}
      <motion.a
        href="#shinobi"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.8 },
          y: { repeat: Infinity, duration: 1.8, ease: "easeInOut" },
        }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-foreground/40 hover:text-vermillion-bright"
        aria-label="Scroll down"
      >
        <span className="font-kanji block text-center text-[8px] tracking-[0.1em] text-foreground/30">
          DOWN
        </span>
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.a>
    </section>
  );
}
