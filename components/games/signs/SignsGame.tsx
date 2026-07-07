"use client";

/**
 * Weave the Signs — watch the hand-seal chain flash, then weave it back. The
 * lit seal pulses during playback; correct presses glow and tick, a wrong press
 * fizzles and shakes. Logic lives in games/signs/** — this file renders + juices.
 */

import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { useEffect, useRef } from "react";
import { BrushStroke } from "@/components/icons";
import {
  playFizzle,
  playJutsu,
  playSealTick,
} from "@/components/rasengan/sound";
import type { SignsState } from "@/games/signs/types";

/* ------------------------------------------------------------------ */
/* Idle title                                                          */
/* ------------------------------------------------------------------ */

function IdleScreen({ signs }: { signs: SignsState }) {
  return (
    <div className="mx-auto max-w-md text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 240, damping: 16 }}
      >
        <div className="hanko mx-auto grid h-20 w-20 place-items-center font-display text-4xl">
          印
        </div>
      </motion.div>
      <p className="mt-6 text-sm leading-relaxed text-foreground/60">
        Watch the hand-seal chain, then weave it back in order. Every round adds
        one seal. One wrong seal and the jutsu fizzles.
      </p>
      <p className="mt-3 text-xs text-gold/70">Longest chain: 印 {signs.best}</p>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => signs.start()}
        className="mt-8 rounded-full border-2 border-vermillion-bright/70 px-8 py-3 text-sm uppercase tracking-[0.2em] text-foreground hover:bg-vermillion/20"
      >
        Begin weaving
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Seal grid                                                           */
/* ------------------------------------------------------------------ */

function SealGrid({ signs }: { signs: SignsState }) {
  const { seals, sequence, showIndex, status, flashId, wrongId } = signs;
  const activeId = showIndex >= 0 ? sequence[showIndex]?.id : null;

  // Sound cues: tick when a seal lights during playback / correct press, fizzle on miss.
  const prevActive = useRef<string | null>(null);
  useEffect(() => {
    if (activeId && activeId !== prevActive.current) playSealTick();
    prevActive.current = activeId;
  }, [activeId]);
  const prevFlash = useRef<string | null>(null);
  useEffect(() => {
    if (flashId && flashId !== prevFlash.current) playSealTick();
    prevFlash.current = flashId;
  }, [flashId]);
  useEffect(() => {
    if (wrongId) playFizzle();
  }, [wrongId]);

  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
      {seals.map((seal) => {
        const lit = seal.id === activeId;
        const flash = seal.id === flashId;
        const wrong = seal.id === wrongId;
        const interactive = status === "input";
        return (
          <motion.button
            key={seal.id}
            type="button"
            disabled={!interactive}
            onClick={() => signs.press(seal.id)}
            whileTap={interactive ? { scale: 0.9 } : undefined}
            animate={
              wrong
                ? { x: [0, -8, 8, -6, 6, 0] }
                : lit || flash
                  ? { scale: [1, 1.14, 1] }
                  : { scale: 1 }
            }
            transition={{ duration: wrong ? 0.4 : 0.3 }}
            className={`relative grid aspect-square place-items-center rounded-xl border font-kanji text-3xl transition-colors ${
              lit
                ? "border-chakra bg-chakra/20 text-chakra animate-glow"
                : flash
                  ? "border-emerald-400 bg-emerald-400/20 text-emerald-300"
                  : wrong
                    ? "border-vermillion-bright bg-vermillion/25 text-vermillion-bright"
                    : "border-gold-dim/25 bg-[#0d0f16]/70 text-foreground/80"
            } ${interactive ? "cursor-pointer hover:border-gold" : "cursor-default"}`}
            style={
              lit
                ? { boxShadow: "0 0 30px -4px rgba(77,195,255,0.7)" }
                : flash
                  ? { boxShadow: "0 0 24px -6px rgba(95,208,138,0.7)" }
                  : undefined
            }
          >
            <span>{seal.kanji}</span>
            <span className="absolute bottom-1 text-[8px] uppercase tracking-[0.15em] text-foreground/40">
              {seal.romaji}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Progress pips                                                       */
/* ------------------------------------------------------------------ */

function ProgressPips({ signs }: { signs: SignsState }) {
  const { sequence, inputIndex, status } = signs;
  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5">
      {sequence.map((_, i) => {
        const done = status === "input" && i < inputIndex;
        return (
          <span
            key={i}
            className={`h-2 w-2 rounded-full transition-colors ${
              done ? "bg-emerald-400" : "bg-gold-dim/30"
            }`}
          />
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Playing view                                                        */
/* ------------------------------------------------------------------ */

function PlayScreen({ signs }: { signs: SignsState }) {
  const { status, round, best } = signs;
  const arena = useAnimationControls();
  const prevRound = useRef(round);

  // Jutsu chime + flourish whenever a whole chain is completed (round grows).
  useEffect(() => {
    if (round > prevRound.current && prevRound.current > 0) {
      playJutsu("wind");
      arena.start({ scale: [1, 1.03, 1], transition: { duration: 0.4 } });
    }
    prevRound.current = round;
  }, [round, arena]);

  const phase =
    status === "showing" ? "Watch closely…" : "Weave the signs";

  return (
    <motion.div animate={arena} className="mx-auto max-w-md">
      <div className="mb-5 flex items-center justify-between text-xs">
        <span className="font-display text-lg text-foreground">
          Chain <span className="text-vermillion-bright">{round}</span>
        </span>
        <span className="text-gold/70">Best 印 {best}</span>
      </div>

      <div className="mb-4 text-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={phase}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className={`font-kanji text-sm uppercase tracking-[0.3em] ${
              status === "showing" ? "text-chakra" : "text-vermillion-bright"
            }`}
          >
            {phase}
          </motion.span>
        </AnimatePresence>
      </div>

      <SealGrid signs={signs} />

      <div className="mt-6">
        <ProgressPips signs={signs} />
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Game over                                                           */
/* ------------------------------------------------------------------ */

function GameOverScreen({ signs }: { signs: SignsState }) {
  // round holds the chain length that was in progress; the survived chain is round-1.
  const cleared = Math.max(0, signs.round - 1);
  return (
    <div className="mx-auto max-w-md text-center">
      <motion.div
        initial={{ scale: 0.4, opacity: 0, rotate: -6 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 16 }}
      >
        <div
          className="hanko mx-auto mb-4 grid h-16 w-16 place-items-center font-display text-3xl"
          style={{ background: "#e2554a" }}
        >
          断
        </div>
        <h2
          className="font-display text-4xl"
          style={{ color: "#e2554a", textShadow: "0 0 30px rgba(226,85,74,0.4)" }}
        >
          Jutsu fizzled
        </h2>
        <span className="mx-auto mt-3 block w-40 text-vermillion/70">
          <BrushStroke className="h-2 w-full" />
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mt-6"
      >
        <div className="font-display text-5xl text-foreground">{cleared}</div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-foreground/50">
          seals woven
        </div>
        <p className="mt-4 text-xs text-gold/70">Longest chain: 印 {signs.best}</p>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => signs.start()}
        className="mt-8 rounded-full border-2 border-vermillion-bright/70 px-8 py-3 text-sm uppercase tracking-[0.2em] text-foreground hover:bg-vermillion/20"
      >
        Weave again
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function SignsGame({ signs }: { signs: SignsState }) {
  const { status } = signs;
  return (
    <AnimatePresence mode="wait">
      {status === "idle" && (
        <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <IdleScreen signs={signs} />
        </motion.div>
      )}
      {(status === "showing" || status === "input") && (
        <motion.div key="play" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <PlayScreen signs={signs} />
        </motion.div>
      )}
      {status === "gameover" && (
        <motion.div key="over" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <GameOverScreen signs={signs} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
