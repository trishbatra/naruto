"use client";

import { motion } from "framer-motion";
import PixelDuel from "./PixelDuel";
import RasenganButton from "./rasengan/RasenganButton";

const fadeUp = {
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
};

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-16 pt-28 lg:grid-cols-[1.05fr_1fr]"
    >
      {/* giant kanji watermark */}
      <span
        aria-hidden
        className="font-kanji pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none text-[26rem] leading-none text-foreground/[0.03]"
      >
        忍
      </span>


      {/* ---- left: content ---- */}
      <div className="relative z-10 order-2 lg:order-1">
        <motion.div
          {...fadeUp}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="flex items-center gap-3"
        >
          <span className="hanko h-9 w-9 text-lg">忍</span>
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
          className="font-kanji mt-3 text-lg tracking-[0.55em] text-foreground/45"
        >
          うずまき ナルト
        </motion.p>

        <motion.div
          {...fadeUp}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="rule-gold mt-7 w-64"
        />

        <motion.div
          {...fadeUp}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <RasenganButton
            onAction={() => scrollTo("shinobi")}
            className="group relative bg-vermillion px-8 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#f5ead2] transition-colors hover:bg-vermillion-bright"
          >
            <span className="font-kanji mr-3 text-sm tracking-normal">忍</span>
            Meet the Shinobi
          </RasenganButton>

          <RasenganButton
            onAction={() => scrollTo("jutsu")}
            className="border border-gold-dim/60 px-8 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold transition-colors hover:border-gold hover:text-foreground"
          >
            <span className="font-kanji mr-3 text-sm tracking-normal">術</span>
            Learn the Jutsu
          </RasenganButton>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-8 text-xs tracking-wide text-foreground/30"
        >
          click anywhere — the chakra answers
        </motion.p>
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
        <span className="font-kanji block text-center text-[10px] tracking-[0.3em] text-foreground/30">
          下
        </span>
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.a>
    </section>
  );
}
