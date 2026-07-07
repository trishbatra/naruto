"use client";

/**
 * Kunai Reaction — a ring closes from the rim toward the bullseye; tap the
 * instant it crosses the gold arc. PERFECT bursts gold and grows the streak; a
 * miss shakes and spends a heart. Logic lives in games/kunai/** — this renders.
 */

import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { useEffect, useRef } from "react";
import { BrushStroke } from "@/components/icons";
import {
  playFizzle,
  playImpact,
  playWhoosh,
} from "@/components/rasengan/sound";
import type { HitKind, KunaiState } from "@/games/kunai/types";

const RING_MAX = 150; // outer radius (px) at progress 0
const RING_MIN = 26; // bullseye radius at progress 1
const SVG = 340;
const CENTER = SVG / 2;

function radiusFor(progress: number): number {
  return RING_MAX - (RING_MAX - RING_MIN) * progress;
}

const hitCopy: Record<HitKind, { label: string; color: string }> = {
  perfect: { label: "PERFECT!", color: "#5fd08a" },
  good: { label: "Good", color: "#f2c94a" },
  miss: { label: "Miss", color: "#e2554a" },
};

/* ------------------------------------------------------------------ */
/* Idle                                                                */
/* ------------------------------------------------------------------ */

function IdleScreen({ kunai }: { kunai: KunaiState }) {
  return (
    <div className="mx-auto max-w-md text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 240, damping: 16 }}
      >
        <div className="hanko mx-auto grid h-20 w-20 place-items-center font-display text-4xl">
          刃
        </div>
      </motion.div>
      <p className="mt-6 text-sm leading-relaxed text-foreground/60">
        A ring closes toward the bullseye. Tap the moment it crosses the{" "}
        <span className="text-gold">gold zone</span> — dead-centre lands a
        PERFECT. Rings get faster and narrower. Three misses and you're out.
      </p>
      <p className="mt-3 text-xs text-gold/70">Best score: 刃 {kunai.best}</p>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => kunai.start()}
        className="mt-8 rounded-full border-2 border-vermillion-bright/70 px-8 py-3 text-sm uppercase tracking-[0.2em] text-foreground hover:bg-vermillion/20"
      >
        Take aim
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hearts                                                              */
/* ------------------------------------------------------------------ */

function Hearts({ lives, max }: { lives: number; max: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <motion.span
          key={i}
          animate={i >= lives ? { scale: [1.4, 1], opacity: 0.25 } : { opacity: 1 }}
          className="text-lg"
          style={{ color: i < lives ? "#e2554a" : "#4b5163" }}
        >
          {i < lives ? "❤" : "♡"}
        </motion.span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The targeting ring                                                  */
/* ------------------------------------------------------------------ */

function TargetRing({ kunai }: { kunai: KunaiState }) {
  const { ringProgress, target, status, lastHit } = kunai;
  const arena = useAnimationControls();

  const innerR = radiusFor(target.end);
  const outerR = radiusFor(target.start);
  const zoneMid = (innerR + outerR) / 2;
  const zoneWidth = Math.max(4, outerR - innerR);
  const ringR = radiusFor(ringProgress);

  // Sound + shake keyed off each throw.
  const prevThrow = useRef(kunai.lastThrowAt);
  useEffect(() => {
    if (kunai.lastThrowAt !== prevThrow.current) {
      if (lastHit === "miss") {
        playFizzle();
        arena.start({ x: [0, -10, 10, -6, 0], transition: { duration: 0.32 } });
      } else {
        playWhoosh();
        playImpact();
      }
    }
    prevThrow.current = kunai.lastThrowAt;
  }, [kunai.lastThrowAt, lastHit, arena]);

  const showRing = status === "arming";
  const reveal = status === "result" && lastHit;

  return (
    <motion.div animate={arena} className="relative mx-auto" style={{ width: SVG, maxWidth: "100%" }}>
      <svg viewBox={`0 0 ${SVG} ${SVG}`} className="w-full">
        {/* faint travel guide */}
        <circle cx={CENTER} cy={CENTER} r={RING_MAX} fill="none" stroke="rgba(194,163,90,0.12)" strokeWidth={1} />
        {/* gold hit zone */}
        <circle
          cx={CENTER}
          cy={CENTER}
          r={zoneMid}
          fill="none"
          stroke="rgba(212,163,63,0.9)"
          strokeWidth={zoneWidth}
          style={{ filter: "drop-shadow(0 0 8px rgba(212,163,63,0.6))" }}
        />
        {/* bullseye */}
        <circle cx={CENTER} cy={CENTER} r={RING_MIN} fill="rgba(255,143,51,0.15)" stroke="rgba(255,143,51,0.7)" strokeWidth={2} />
        <circle cx={CENTER} cy={CENTER} r={5} fill="#ff8f33" />
        {/* the closing ring */}
        {showRing && (
          <circle
            cx={CENTER}
            cy={CENTER}
            r={ringR}
            fill="none"
            stroke="#4dc3ff"
            strokeWidth={4}
            style={{ filter: "drop-shadow(0 0 10px rgba(77,195,255,0.9))" }}
          />
        )}
      </svg>

      {/* result flash */}
      <AnimatePresence>
        {reveal && (
          <motion.div
            key={kunai.lastThrowAt}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.3, opacity: 0 }}
            className="pointer-events-none absolute inset-0 grid place-items-center"
          >
            <span
              className="font-display text-4xl"
              style={{
                color: hitCopy[lastHit].color,
                textShadow: `0 0 26px ${hitCopy[lastHit].color}88`,
              }}
            >
              {hitCopy[lastHit].label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Playing                                                             */
/* ------------------------------------------------------------------ */

function PlayScreen({ kunai }: { kunai: KunaiState }) {
  const { score, streak, lives, maxLives, status } = kunai;
  const armed = status === "arming";

  return (
    <div className="mx-auto max-w-md">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-foreground/50">Score</div>
          <div className="font-display text-3xl leading-none text-foreground">{score}</div>
        </div>
        <AnimatePresence>
          {streak >= 2 && (
            <motion.div
              key="streak"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="font-kanji text-sm uppercase tracking-[0.25em] text-vermillion-bright"
            >
              🔥 {streak} streak
            </motion.div>
          )}
        </AnimatePresence>
        <Hearts lives={lives} max={maxLives} />
      </div>

      {/* Tap surface */}
      <button
        type="button"
        onPointerDown={() => kunai.tap()}
        disabled={!armed}
        className="w-full outline-none"
        aria-label="Throw kunai"
      >
        <TargetRing kunai={kunai} />
      </button>

      <p className="mt-3 text-center text-[11px] uppercase tracking-[0.25em] text-foreground/50">
        {armed ? "Tap in the gold!" : "…"}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Game over                                                           */
/* ------------------------------------------------------------------ */

function GameOverScreen({ kunai }: { kunai: KunaiState }) {
  const { score, bestStreak, best } = kunai;
  const newBest = score >= best && score > 0;
  return (
    <div className="mx-auto max-w-md text-center">
      <motion.div
        initial={{ scale: 0.4, opacity: 0, rotate: -6 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 16 }}
      >
        <div className="hanko mx-auto mb-4 grid h-16 w-16 place-items-center font-display text-3xl">
          刃
        </div>
        <h2 className="font-display text-4xl text-foreground">Out of kunai</h2>
        <span className="mx-auto mt-3 block w-40 text-vermillion/70">
          <BrushStroke className="h-2 w-full" />
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mt-6 flex items-center justify-center gap-10"
      >
        <div>
          <div className="font-display text-5xl text-vermillion-bright">{score}</div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-foreground/50">Score</div>
        </div>
        <div>
          <div className="font-display text-5xl text-gold">{bestStreak}</div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-foreground/50">Best streak</div>
        </div>
      </motion.div>

      {newBest ? (
        <motion.p
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 font-kanji text-sm uppercase tracking-[0.3em] text-emerald-400"
        >
          ★ New best ★
        </motion.p>
      ) : (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-xs text-gold/70"
        >
          Best score: 刃 {best}
        </motion.p>
      )}

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => kunai.start()}
        className="mt-8 rounded-full border-2 border-vermillion-bright/70 px-8 py-3 text-sm uppercase tracking-[0.2em] text-foreground hover:bg-vermillion/20"
      >
        Throw again
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function KunaiGame({ kunai }: { kunai: KunaiState }) {
  const { status } = kunai;
  return (
    <AnimatePresence mode="wait">
      {status === "idle" && (
        <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <IdleScreen kunai={kunai} />
        </motion.div>
      )}
      {(status === "arming" || status === "result") && (
        <motion.div key="play" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <PlayScreen kunai={kunai} />
        </motion.div>
      )}
      {status === "gameover" && (
        <motion.div key="over" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <GameOverScreen kunai={kunai} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
