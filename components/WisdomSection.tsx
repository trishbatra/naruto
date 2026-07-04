"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import SectionTitle from "./SectionTitle";
import RasenganButton from "./rasengan/RasenganButton";

const QUOTES = [
  {
    text: "I'm not gonna run away, I never go back on my word! That's my nindō: my ninja way!",
    who: "Naruto Uzumaki",
    seal: "渦",
  },
  {
    text: "In the ninja world, those who break the rules are scum. But those who abandon their friends are worse than scum.",
    who: "Kakashi Hatake",
    seal: "写",
  },
  {
    text: "A person grows up when they're able to overcome hardships. Protection is important, but there are some things a person must learn on their own.",
    who: "Jiraiya",
    seal: "仙",
  },
  {
    text: "Hard work is worthless for those that don't believe in themselves.",
    who: "Naruto Uzumaki",
    seal: "渦",
  },
  {
    text: "When people are protecting something truly special to them, they truly can become... as strong as they can be.",
    who: "Haku",
    seal: "白",
  },
];

export default function WisdomSection() {
  const [index, setIndex] = useState(0);
  const quote = QUOTES[index];

  return (
    <section id="wisdom" className="relative z-10 mx-auto max-w-4xl px-5 py-28">
      <SectionTitle kanji="道" title="Ninja Wisdom" />

      <ScrollReveal delay={0.15}>
        {/* washi paper scroll */}
        <div className="relative mt-14">
          {/* scroll rods */}
          <div className="absolute -top-2.5 left-1/2 h-2.5 w-[104%] -translate-x-1/2 rounded-full bg-[#3a2418] shadow-md" />
          <div className="absolute -bottom-2.5 left-1/2 h-2.5 w-[104%] -translate-x-1/2 rounded-full bg-[#3a2418] shadow-md" />

          <div className="relative overflow-hidden bg-paper px-8 py-12 text-paper-ink shadow-2xl sm:px-14 sm:py-16">
            {/* paper fibre tint + giant watermark */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(160,120,60,0.08),transparent_60%)]" />
            <span
              aria-hidden
              className="font-kanji pointer-events-none absolute -right-6 -top-10 select-none text-[13rem] leading-none text-paper-ink/[0.05]"
            >
              道
            </span>

            <div className="relative min-h-36">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={index}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.4 }}
                >
                  <p className="font-display text-xl leading-relaxed sm:text-2xl">
                    「{quote.text}」
                  </p>
                  <footer className="mt-8 flex items-center gap-3">
                    <span className="hanko h-9 w-9 rotate-[-4deg] text-base">
                      {quote.seal}
                    </span>
                    <cite className="text-xs font-semibold uppercase not-italic tracking-[0.25em] text-paper-ink/70">
                      {quote.who}
                    </cite>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex items-center justify-between">
              {/* dots */}
              <div className="flex gap-2">
                {QUOTES.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 transition-all duration-300 ${
                      i === index ? "w-7 bg-vermillion" : "w-1.5 bg-paper-ink/20"
                    }`}
                  />
                ))}
              </div>

              <RasenganButton
                ariaLabel="Next quote"
                onAction={() => setIndex((i) => (i + 1) % QUOTES.length)}
                className="bg-paper-ink px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-paper transition-colors hover:bg-vermillion"
              >
                Next 次へ
              </RasenganButton>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
