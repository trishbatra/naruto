"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import SectionTitle from "./SectionTitle";
import SealCaster from "./jutsu/SealCaster";
import JutsuFX from "./jutsu/JutsuFX";
import type { JutsuSound } from "./rasengan/sound";

const MASTERED_KEY = "naruto-jutsu-mastered";

type Jutsu = {
  name: string;
  kanji: string; // full japanese name
  seal: string; // single kanji for the seal square
  element: string; // e.g. 忍術 NINJUTSU
  rank: string;
  desc: string;
  handSigns: string[]; // zodiac kanji
  fx: JutsuSound; // which full-screen effect + sound this jutsu fires
};

const JUTSU: Jutsu[] = [
  {
    name: "Shadow Clone Jutsu",
    kanji: "影分身の術",
    seal: "影",
    element: "忍術 · NINJUTSU",
    rank: "B",
    desc: "Forbidden for a reason: it splits your chakra — and your memories — across every copy. Naruto turned an academy failure into an army.",
    handSigns: ["巳", "未", "亥"],
    fx: "clone",
  },
  {
    name: "Rasengan",
    kanji: "螺旋丸",
    seal: "螺",
    element: "忍術 · NINJUTSU",
    rank: "A",
    desc: "The Fourth Hokage's spiralling sphere — pure shape transformation, no hand signs, three years to invent. Several are in flight on this page.",
    handSigns: ["卯", "辰", "巳"],
    fx: "rasengan",
  },
  {
    name: "Chidori",
    kanji: "千鳥",
    seal: "雷",
    element: "雷遁 · LIGHTNING",
    rank: "A",
    desc: "A thousand birds screaming in one hand. Kakashi's only original jutsu — deadly in a straight line, blinding without the Sharingan.",
    handSigns: ["丑", "卯", "申"],
    fx: "lightning",
  },
  {
    name: "Fireball Jutsu",
    kanji: "火球の術",
    seal: "火",
    element: "火遁 · FIRE",
    rank: "C",
    desc: "The Uchiha coming-of-age rite. A clan wasn't considered grown until the river caught the glow of their first fireball.",
    handSigns: ["巳", "未", "申", "亥", "午", "寅"],
    fx: "fire",
  },
  {
    name: "Summoning Jutsu",
    kanji: "口寄せの術",
    seal: "寄",
    element: "時空間 · SPACE-TIME",
    rank: "C",
    desc: "Blood, contract, palm to earth — and something vast answers. Toads, slugs, snakes: choose your patron carefully.",
    handSigns: ["亥", "戌", "酉", "申", "未"],
    fx: "summon",
  },
  {
    name: "Transformation Jutsu",
    kanji: "変化の術",
    seal: "変",
    element: "変化 · TRANSFORMATION",
    rank: "E",
    desc: "Academy basics — unless you're Naruto, whose infamous variant has dropped more elite shinobi than most S-ranks.",
    handSigns: ["戌", "亥", "巳"],
    fx: "transform",
  },
];

export default function JutsuSection() {
  const [open, setOpen] = useState<string | null>(null);
  const [casting, setCasting] = useState<string | null>(null);
  const [firing, setFiring] = useState<JutsuSound | null>(null);
  const [mastered, setMastered] = useState<Set<string>>(new Set());

  // hydrate mastered jutsu from a previous visit
  useEffect(() => {
    const hydrate = () => {
      try {
        const raw = window.localStorage.getItem(MASTERED_KEY);
        if (raw) setMastered(new Set(JSON.parse(raw) as string[]));
      } catch {
        /* ignore */
      }
    };
    hydrate();
  }, []);

  const master = (name: string) => {
    setMastered((prev) => {
      if (prev.has(name)) return prev;
      const next = new Set(prev);
      next.add(name);
      window.localStorage.setItem(MASTERED_KEY, JSON.stringify([...next]));
      return next;
    });
  };

  return (
    <section id="jutsu" className="relative z-10 mx-auto max-w-6xl px-5 py-28">
      <SectionTitle
        kanji="忍術"
        title="The Jutsu"
        sub="Unroll a scroll, then weave the hand seals to cast it."
      />

      <AnimatePresence>
        {firing && (
          <JutsuFX key={firing} kind={firing} onDone={() => setFiring(null)} />
        )}
      </AnimatePresence>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {JUTSU.map((j, i) => {
          const isOpen = open === j.name;
          const isMastered = mastered.has(j.name);
          const isCasting = casting === j.name;
          return (
            <ScrollReveal key={j.name} delay={(i % 3) * 0.1}>
              <motion.button
                type="button"
                data-rasengan-target
                onClick={() => {
                  setOpen(isOpen ? null : j.name);
                  if (isOpen) setCasting(null);
                }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.985 }}
                className={`group relative block w-full overflow-hidden border bg-ink p-6 text-left transition-colors duration-300 ${
                  isOpen
                    ? "border-vermillion/70"
                    : "border-gold-dim/25 hover:border-gold-dim/60"
                }`}
              >
                {/* watermark */}
                <span
                  aria-hidden
                  className="font-kanji pointer-events-none absolute -bottom-8 -right-3 select-none text-[7rem] leading-none text-foreground/[0.04]"
                >
                  {j.seal}
                </span>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-wide text-foreground">
                      {j.name}
                    </h3>
                    <p className="font-kanji mt-1 text-sm text-foreground/35">
                      {j.kanji}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-center gap-1">
                    <span className="hanko h-10 w-10 text-base">{j.rank}</span>
                    {isMastered && (
                      <span
                        title="Mastered"
                        className="font-kanji rounded-sm border border-vermillion-bright/60 px-1 text-[9px] leading-tight text-vermillion-bright"
                      >
                        習得
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-4 text-[10px] uppercase tracking-[0.25em] text-gold/80">
                  {j.element}
                </p>

                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="mt-4 text-sm leading-relaxed text-foreground/55">
                    {j.desc}
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-foreground/35">
                      Seals
                    </span>
                    {j.handSigns.map((s, k) => (
                      <motion.span
                        key={k}
                        initial={{ scale: 0 }}
                        animate={isOpen ? { scale: 1 } : { scale: 0 }}
                        transition={{ delay: 0.12 + k * 0.06, type: "spring", stiffness: 320 }}
                        className="font-kanji grid h-7 w-7 place-items-center border border-gold-dim/40 text-xs text-foreground/75"
                      >
                        {s}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                <p className="mt-4 text-[10px] uppercase tracking-[0.25em] text-foreground/30 transition-colors group-hover:text-foreground/50">
                  {isOpen ? "— roll up" : "+ unroll the scroll"}
                </p>
              </motion.button>

              {/* cast panel — kept OUTSIDE the card button so its own buttons
                  aren't nested inside one */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden border border-t-0 border-vermillion/40 bg-ink/60 px-4 pb-4"
                  >
                    {isCasting ? (
                      <SealCaster
                        signs={j.handSigns}
                        onComplete={() => {
                          setFiring(j.fx);
                          master(j.name);
                          setCasting(null);
                        }}
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setCasting(j.name)}
                        className="mt-3 w-full rounded border border-vermillion/50 bg-vermillion/10 py-2.5 text-xs font-semibold uppercase tracking-[0.3em] text-vermillion-bright transition-colors hover:bg-vermillion/20"
                      >
                        印を結ぶ · Cast Jutsu
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
