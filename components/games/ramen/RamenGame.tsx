"use client";

/**
 * Ichiraku Ramen Rush — the marquee masher. Every slurp pops the bowl, punches
 * the combo counter, throws noodle particles and (at high combo) micro-shakes
 * the arena. The 3·2·1 countdown slams in; the win/lose reveal is a moment.
 * Logic lives in games/ramen/** — this file only renders + juices it.
 */

import {
  AnimatePresence,
  motion,
  useAnimationControls,
  type Variants,
} from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import PixelNinja from "@/components/pixel/PixelNinja";
import { BrushStroke } from "@/components/icons";
import type { RamenSide, RamenState } from "@/games/ramen/types";

/* ------------------------------------------------------------------ */
/* Roster select                                                       */
/* ------------------------------------------------------------------ */

function SelectScreen({ ramen }: { ramen: RamenState }) {
  return (
    <div className="mx-auto max-w-3xl">
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 text-center text-sm text-foreground/60"
      >
        Pick your eater ·{" "}
        <span className="font-display text-gold">🍜 {ramen.highScore}</span> best
      </motion.p>
      <motion.div
        className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.03 } } }}
      >
        {ramen.roster.map((f) => (
          <motion.button
            key={f.id}
            variants={{
              hidden: { opacity: 0, y: 14, scale: 0.9 },
              show: { opacity: 1, y: 0, scale: 1 },
            }}
            whileHover={{ y: -4, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => ramen.choose(f.id)}
            className="group flex flex-col items-center gap-1 rounded-lg border border-gold-dim/25 bg-black/25 p-2 transition-colors hover:border-vermillion-bright"
            style={{ boxShadow: `inset 0 -18px 30px -24px ${f.accent}` }}
            title={f.name}
          >
            <span className="grid h-12 w-full place-items-end overflow-hidden">
              <PixelNinja id={f.id} scale={3.2} anim={f.anim} name={f.name} team={f.team} village={f.village} />
            </span>
            <span className="text-[9px] text-foreground/70 group-hover:text-vermillion-bright">{f.short}</span>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mini scoreboard (top of arena)                                      */
/* ------------------------------------------------------------------ */

function MiniBoard({
  side,
  label,
  align,
  slurpsPerBowl,
  leading,
}: {
  side: RamenSide;
  label: string;
  align: "left" | "right";
  slurpsPerBowl: number;
  leading: boolean;
}) {
  const fill = (side.slurps / slurpsPerBowl) * 100;
  const bowlControls = useAnimationControls();
  const prevBowls = useRef(side.bowls);
  useEffect(() => {
    if (side.bowls > prevBowls.current) {
      bowlControls.start({ scale: [1, 1.5, 1], rotate: [0, -8, 0] });
    }
    prevBowls.current = side.bowls;
  }, [side.bowls, bowlControls]);

  return (
    <div className={`flex items-center gap-3 ${align === "right" ? "flex-row-reverse text-right" : ""}`}>
      <div className="relative grid h-14 w-14 shrink-0 place-items-end overflow-hidden rounded-lg border border-gold-dim/20 bg-black/40">
        <div className={align === "right" ? "scale-x-[-1]" : ""}>
          <PixelNinja id={side.fighter.id} scale={2.6} anim={side.fighter.anim} name={side.fighter.name} team={side.fighter.team} village={side.fighter.village} />
        </div>
        {leading && (
          <motion.span
            layoutId="ramen-crown"
            className="absolute -top-1 left-1/2 -translate-x-1/2 text-xs"
          >
            👑
          </motion.span>
        )}
      </div>
      <div className="min-w-[92px]">
        <div className={`flex items-center gap-1.5 ${align === "right" ? "flex-row-reverse" : ""}`}>
          <span className="text-[10px] uppercase tracking-[0.2em] text-foreground/50">{label}</span>
          <span className="font-display text-sm" style={{ color: side.fighter.accent }}>
            {side.fighter.short}
          </span>
        </div>
        <div className={`mt-0.5 flex items-baseline gap-1.5 ${align === "right" ? "flex-row-reverse" : ""}`}>
          <motion.span animate={bowlControls} className="font-display text-3xl leading-none text-foreground">
            {side.bowls}
          </motion.span>
          <span className="text-sm">🍜</span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-black/50">
          <motion.div
            className="h-full rounded-full"
            style={{ background: side.fighter.accent }}
            animate={{ width: `${fill}%` }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
          />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Countdown overlay                                                   */
/* ------------------------------------------------------------------ */

function Countdown({ n }: { n: number }) {
  return (
    <div className="grid min-h-[360px] place-items-center">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={n}
          initial={{ scale: 2.6, opacity: 0, rotate: -12 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0.3, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 22 }}
          className="relative grid place-items-center"
        >
          <motion.span
            key={`ring-${n}`}
            className="absolute h-44 w-44 rounded-full border-4 border-vermillion-bright/70"
            initial={{ scale: 0.4, opacity: 0.9 }}
            animate={{ scale: 1.9, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
          <span
            className="font-display text-[9rem] leading-none text-vermillion-bright"
            style={{ textShadow: "0 0 40px rgba(255,143,51,0.6)" }}
          >
            {n}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Slurp particles                                                     */
/* ------------------------------------------------------------------ */

type Particle = { id: number; dx: number; rot: number; char: string; hue: string };
const NOODLE_CHARS = ["🍜", "🍥", "〰", "🥢", "💥"];

/* ------------------------------------------------------------------ */
/* Eating arena                                                        */
/* ------------------------------------------------------------------ */

const comboColor = (c: number) =>
  c >= 15 ? "#ff5a3c" : c >= 10 ? "#ff8f33" : c >= 5 ? "#f2c94a" : "#c2a35a";

function Arena({ ramen }: { ramen: RamenState }) {
  const { you, rival, status, timeLeftMs, durationMs, combo, comboPeak, slurpsPerBowl } = ramen;
  const buttonControls = useAnimationControls();
  const arenaControls = useAnimationControls();
  const comboControls = useAnimationControls();
  const chopControls = useAnimationControls();
  const [particles, setParticles] = useState<Particle[]>([]);
  const [go, setGo] = useState(false);
  const seq = useRef(0);

  // "GO!" flash the instant the race opens.
  useEffect(() => {
    if (status === "eating") {
      setGo(true);
      const t = setTimeout(() => setGo(false), 650);
      return () => clearTimeout(t);
    }
  }, [status]);

  const spawn = useCallback((currentCombo: number) => {
    const batch: Particle[] = [];
    const count = currentCombo >= 10 ? 4 : currentCombo >= 5 ? 3 : 2;
    for (let i = 0; i < count; i++) {
      batch.push({
        id: seq.current++,
        dx: (Math.random() - 0.5) * 220,
        rot: (Math.random() - 0.5) * 260,
        char: NOODLE_CHARS[Math.floor(Math.random() * NOODLE_CHARS.length)],
        hue: comboColor(currentCombo),
      });
    }
    setParticles((prev) => [...prev, ...batch].slice(-36));
  }, []);

  const handleSlurp = useCallback(() => {
    if (status !== "eating") return;
    const c = ramen.combo;
    ramen.slurp();
    buttonControls.start({ scale: [1, 0.86, 1.08, 1], transition: { duration: 0.22, times: [0, 0.3, 0.6, 1] } });
    chopControls.start({ rotate: [18, -6, 18], transition: { duration: 0.18 } });
    comboControls.start({ scale: [1, 1.35, 1], transition: { duration: 0.18 } });
    spawn(c);
    if (c >= 10) {
      arenaControls.start({ x: [0, -4, 5, -3, 0], transition: { duration: 0.18 } });
    }
  }, [status, ramen, buttonControls, comboControls, arenaControls, chopControls, spawn]);

  const removeParticle = useCallback((id: number) => {
    setParticles((prev) => prev.filter((p) => p.id !== id));
  }, []);

  if (!you || !rival) return null;

  const timePct = Math.max(0, (timeLeftMs / durationMs) * 100);
  const lowTime = timeLeftMs <= 3000;
  const youLeading = you.totalSlurps > rival.totalSlurps;
  const rivalLeading = rival.totalSlurps > you.totalSlurps;

  return (
    <motion.div animate={arenaControls} className="mx-auto max-w-xl">
      {/* Scoreboards */}
      <div className="flex items-center justify-between gap-4">
        <MiniBoard side={you} label="You" align="left" slurpsPerBowl={slurpsPerBowl} leading={youLeading} />
        <span className="font-kanji text-2xl text-vermillion-bright/60">VS</span>
        <MiniBoard side={rival} label="Rival" align="right" slurpsPerBowl={slurpsPerBowl} leading={rivalLeading} />
      </div>

      {/* Timer bar */}
      <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-black/50">
        <motion.div
          className="h-full rounded-full"
          style={{ background: lowTime ? "#ff5a3c" : "linear-gradient(90deg,#c2a35a,#ff8f33)" }}
          animate={{ width: `${timePct}%`, opacity: lowTime ? [1, 0.5, 1] : 1 }}
          transition={{ width: { duration: 0.05, ease: "linear" }, opacity: { duration: 0.4, repeat: lowTime ? Infinity : 0 } }}
        />
      </div>
      <div className={`mt-1 text-center text-[11px] tabular-nums ${lowTime ? "text-vermillion-bright" : "text-foreground/50"}`}>
        {(timeLeftMs / 1000).toFixed(1)}s left
      </div>

      {/* Combo */}
      <div className="mt-4 grid place-items-center">
        <AnimatePresence>
          {combo >= 2 && (
            <motion.div
              key="combo"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="flex flex-col items-center"
            >
              <motion.div animate={comboControls} className="font-display text-4xl font-bold" style={{ color: comboColor(combo), textShadow: `0 0 18px ${comboColor(combo)}55` }}>
                {combo}
                <span className="ml-1 text-lg">COMBO</span>
              </motion.div>
              {combo >= 10 && (
                <motion.span
                  className="font-kanji text-xs uppercase tracking-[0.3em]"
                  style={{ color: comboColor(combo) }}
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 0.6, repeat: Infinity }}
                >
                  🔥 {combo >= 15 ? "INFERNO" : "ON FIRE"} 🔥
                </motion.span>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Slurp button + bowl */}
      <div className="relative mt-2 grid place-items-center py-4">
        {/* particles */}
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <AnimatePresence>
            {particles.map((p) => (
              <motion.span
                key={p.id}
                className="absolute text-2xl"
                style={{ color: p.hue }}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.6, rotate: 0 }}
                animate={{ opacity: 0, x: p.dx, y: -180 - Math.random() * 60, scale: 1.3, rotate: p.rot }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                onAnimationComplete={() => removeParticle(p.id)}
              >
                {p.char}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        <motion.button
          type="button"
          onPointerDown={handleSlurp}
          animate={buttonControls}
          whileTap={{ scale: 0.92 }}
          className="relative grid h-56 w-56 place-items-center rounded-full border-4 border-vermillion-bright/70 bg-[radial-gradient(circle_at_50%_35%,rgba(255,143,51,0.25),rgba(13,15,22,0.9))] outline-none"
          style={{ boxShadow: `0 0 40px -6px ${comboColor(combo)}, inset 0 0 40px rgba(0,0,0,0.5)` }}
          aria-label="Slurp"
        >
          {/* eater */}
          <div className="pointer-events-none absolute left-1/2 top-6 -translate-x-1/2">
            <PixelNinja id={you.fighter.id} scale={3.4} anim={you.fighter.anim} name={you.fighter.name} team={you.fighter.team} village={you.fighter.village} />
          </div>
          {/* chopsticks */}
          <motion.div
            animate={chopControls}
            className="pointer-events-none absolute right-8 top-16 origin-bottom"
            style={{ rotate: 18 }}
          >
            <div className="h-14 w-0.5 rotate-6 bg-gold" />
            <div className="-mt-14 ml-1 h-14 w-0.5 -rotate-2 bg-gold-dim" />
          </motion.div>
          {/* bowl */}
          <div className="pointer-events-none absolute bottom-8 grid place-items-center">
            <div className="text-5xl drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]">🍜</div>
          </div>
          <span className="pointer-events-none absolute bottom-2 font-display text-sm uppercase tracking-[0.25em] text-vermillion-bright">
            Slurp!
          </span>
        </motion.button>

        {/* GO! flash */}
        <AnimatePresence>
          {go && (
            <motion.div
              className="pointer-events-none absolute inset-0 grid place-items-center"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: [0.4, 1.2, 1], opacity: [0, 1, 1] }}
              exit={{ scale: 1.6, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="font-display text-7xl text-emerald-400" style={{ textShadow: "0 0 30px rgba(95,208,138,0.7)" }}>
                GO!
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="mt-1 text-center text-[10px] text-foreground/40">
        Mash — fast taps build combo · peak {comboPeak}
      </p>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Result reveal                                                       */
/* ------------------------------------------------------------------ */

const resultCopy: Record<string, { title: string; color: string; kanji: string }> = {
  win: { title: "You out-ate the rival!", color: "#5fd08a", kanji: "勝" },
  lose: { title: "Out-slurped…", color: "#e2554a", kanji: "敗" },
  tie: { title: "Dead heat!", color: "#d8c072", kanji: "分" },
};

const burstVariants: Variants = {
  hidden: { scale: 0, opacity: 0 },
  show: (i: number) => ({
    scale: [0, 1.4, 0],
    opacity: [1, 1, 0],
    x: Math.cos((i / 12) * Math.PI * 2) * 160,
    y: Math.sin((i / 12) * Math.PI * 2) * 160,
    transition: { duration: 1, ease: "easeOut" },
  }),
};

function ResultScreen({ ramen }: { ramen: RamenState }) {
  const { you, rival, result, highScore } = ramen;
  if (!you || !rival || !result) return null;
  const r = resultCopy[result];
  const win = result === "win";

  return (
    <div className="relative mx-auto max-w-lg text-center">
      {win && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.span key={i} custom={i} variants={burstVariants} initial="hidden" animate="show" className="absolute text-2xl">
              {NOODLE_CHARS[i % NOODLE_CHARS.length]}
            </motion.span>
          ))}
        </div>
      )}

      <motion.div
        initial={{ scale: 0.4, opacity: 0, rotate: -6 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 16 }}
      >
        <div className="hanko mx-auto mb-4 h-16 w-16 font-display text-3xl" style={{ background: r.color }}>
          {r.kanji}
        </div>
        <h2 className="font-display text-4xl" style={{ color: r.color, textShadow: `0 0 30px ${r.color}55` }}>
          {r.title}
        </h2>
        <span className="mx-auto mt-3 block w-40" style={{ color: r.color }}>
          <BrushStroke className="h-2 w-full" />
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 flex items-center justify-center gap-8"
      >
        <div>
          <div className="font-display text-5xl" style={{ color: you.fighter.accent }}>{you.bowls}</div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-foreground/50">You 🍜</div>
        </div>
        <span className="font-kanji text-xl text-foreground/40">VS</span>
        <div>
          <div className="font-display text-5xl" style={{ color: rival.fighter.accent }}>{rival.bowls}</div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-foreground/50">Rival 🍜</div>
        </div>
      </motion.div>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-4 text-xs text-gold/70">
        Best run: 🍜 {highScore}
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => ramen.restart()}
        className="mt-8 rounded-full border-2 border-vermillion-bright/70 px-8 py-3 text-sm uppercase tracking-[0.2em] text-foreground hover:bg-vermillion/20"
      >
        Eat again
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function RamenGame({ ramen }: { ramen: RamenState }) {
  const { status } = ramen;

  return (
    <AnimatePresence mode="wait">
      {status === "select" && (
        <motion.div key="select" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <SelectScreen ramen={ramen} />
        </motion.div>
      )}
      {status === "countdown" && (
        <motion.div key="cd" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <Countdown n={ramen.countdown} />
        </motion.div>
      )}
      {status === "eating" && (
        <motion.div key="eat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <Arena ramen={ramen} />
        </motion.div>
      )}
      {status === "done" && (
        <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <ResultScreen ramen={ramen} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
