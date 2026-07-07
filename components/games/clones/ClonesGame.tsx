"use client";

/**
 * Shadow Clone Smash — clones pop up across a 3×3 grid; smash them before they
 * duck away, but never hit the real ninja (gold-ringed). Every smash bursts and
 * punches the combo; a wrong hit flashes red. Logic lives in games/clones/**.
 */

import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import PixelNinja from "@/components/pixel/PixelNinja";
import { BrushStroke } from "@/components/icons";
import { playFizzle, playImpact } from "@/components/rasengan/sound";
import type { Cell, ClonesState } from "@/games/clones/types";

/* ------------------------------------------------------------------ */
/* Idle title                                                          */
/* ------------------------------------------------------------------ */

function IdleScreen({ clones }: { clones: ClonesState }) {
  return (
    <div className="mx-auto max-w-md text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 240, damping: 16 }}
      >
        <div className="hanko mx-auto grid h-20 w-20 place-items-center font-display text-4xl">
          影
        </div>
      </motion.div>
      <p className="mt-6 text-sm leading-relaxed text-foreground/60">
        Shadow clones pop up for a heartbeat — smash as many as you can in 30
        seconds. But watch out: the <span className="text-gold">gold-ringed</span>{" "}
        ninja is the real one. Hit them and your combo shatters.
      </p>
      <p className="mt-3 text-xs text-gold/70">Best score: 影 {clones.best}</p>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => clones.start()}
        className="mt-8 rounded-full border-2 border-vermillion-bright/70 px-8 py-3 text-sm uppercase tracking-[0.2em] text-foreground hover:bg-vermillion/20"
      >
        Start smashing
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* One grid cell                                                       */
/* ------------------------------------------------------------------ */

type Burst = { id: number };

function GridCell({
  cell,
  onSmash,
}: {
  cell: Cell;
  onSmash: (index: number) => void;
}) {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const seq = useRef(0);
  const active = cell.kind !== "empty";
  const isReal = cell.kind === "real";

  const handle = () => {
    if (!active || cell.hit) return;
    if (cell.kind === "clone") {
      setBursts((b) => [...b, { id: seq.current++ }]);
      playImpact();
    } else {
      playFizzle();
    }
    onSmash(cell.index);
  };

  return (
    <button
      type="button"
      onPointerDown={handle}
      className="relative grid aspect-square place-items-center overflow-hidden rounded-xl border border-gold-dim/20 bg-[radial-gradient(circle_at_50%_120%,rgba(24,34,66,0.9),rgba(6,8,14,0.95))]"
    >
      {/* hole shadow */}
      <div className="pointer-events-none absolute bottom-1 left-1/2 h-3 w-3/5 -translate-x-1/2 rounded-[50%] bg-black/60 blur-[2px]" />

      <AnimatePresence>
        {active && !cell.hit && cell.fighter && (
          <motion.div
            key={`${cell.fighter.id}-${cell.spawnedAt}`}
            initial={{ y: 40, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="pointer-events-none relative grid place-items-end"
          >
            {isReal && (
              <span className="absolute inset-0 -m-1 rounded-full border-2 border-gold shadow-[0_0_20px_-2px_rgba(212,163,63,0.8)]" />
            )}
            <PixelNinja
              id={cell.fighter.id}
              scale={3}
              anim={cell.fighter.anim}
              name={cell.fighter.name}
              team={cell.fighter.team}
              village={cell.fighter.village}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* smash bursts */}
      <AnimatePresence>
        {bursts.map((b) => (
          <motion.span
            key={b.id}
            className="pointer-events-none absolute inset-0 grid place-items-center text-3xl"
            initial={{ scale: 0.4, opacity: 1 }}
            animate={{ scale: 1.6, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            onAnimationComplete={() =>
              setBursts((prev) => prev.filter((x) => x.id !== b.id))
            }
          >
            💥
          </motion.span>
        ))}
      </AnimatePresence>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Playing arena                                                       */
/* ------------------------------------------------------------------ */

const comboColor = (c: number) =>
  c >= 15 ? "#ff5a3c" : c >= 8 ? "#ff8f33" : c >= 3 ? "#f2c94a" : "#c2a35a";

function Arena({ clones }: { clones: ClonesState }) {
  const { cells, score, combo, timeLeftMs, durationMs, penaltyAt } = clones;
  const arena = useAnimationControls();
  const comboControls = useAnimationControls();

  // Punch the combo counter on each successful hit.
  const prevHit = useRef(clones.lastHitAt);
  useEffect(() => {
    if (clones.lastHitAt !== prevHit.current) {
      comboControls.start({ scale: [1, 1.35, 1], transition: { duration: 0.18 } });
    }
    prevHit.current = clones.lastHitAt;
  }, [clones.lastHitAt, comboControls]);

  // Red screen-shake when the real ninja is struck.
  const prevPenalty = useRef(penaltyAt);
  useEffect(() => {
    if (penaltyAt !== prevPenalty.current && penaltyAt !== 0) {
      arena.start({ x: [0, -8, 8, -5, 0], transition: { duration: 0.3 } });
    }
    prevPenalty.current = penaltyAt;
  }, [penaltyAt, arena]);

  const timePct = Math.max(0, (timeLeftMs / durationMs) * 100);
  const lowTime = timeLeftMs <= 5000;

  return (
    <motion.div animate={arena} className="mx-auto max-w-md">
      {/* HUD */}
      <div className="mb-4 flex items-end justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-foreground/50">
            Score
          </div>
          <div className="font-display text-4xl leading-none text-foreground">
            {score}
          </div>
        </div>
        <AnimatePresence>
          {combo >= 2 && (
            <motion.div
              key="combo"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="text-right"
            >
              <motion.div
                animate={comboControls}
                className="font-display text-3xl font-bold"
                style={{
                  color: comboColor(combo),
                  textShadow: `0 0 18px ${comboColor(combo)}55`,
                }}
              >
                {combo}
                <span className="ml-1 text-sm">COMBO</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Timer bar */}
      <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-black/50">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: lowTime ? "#ff5a3c" : "linear-gradient(90deg,#c2a35a,#ff8f33)",
          }}
          animate={{ width: `${timePct}%`, opacity: lowTime ? [1, 0.5, 1] : 1 }}
          transition={{
            width: { duration: 0.06, ease: "linear" },
            opacity: { duration: 0.4, repeat: lowTime ? Infinity : 0 },
          }}
        />
      </div>
      <div
        className={`mb-4 text-center text-[11px] tabular-nums ${
          lowTime ? "text-vermillion-bright" : "text-foreground/50"
        }`}
      >
        {(timeLeftMs / 1000).toFixed(1)}s left
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-3">
        {cells.map((cell) => (
          <GridCell key={cell.index} cell={cell} onSmash={clones.smash} />
        ))}
      </div>

      <p className="mt-4 text-center text-[10px] text-foreground/40">
        Smash the clones — avoid the gold-ringed real ninja
      </p>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Result                                                              */
/* ------------------------------------------------------------------ */

function ResultScreen({ clones }: { clones: ClonesState }) {
  const { score, comboPeak, best } = clones;
  const newBest = score >= best && score > 0;
  return (
    <div className="mx-auto max-w-md text-center">
      <motion.div
        initial={{ scale: 0.4, opacity: 0, rotate: -6 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 16 }}
      >
        <div className="hanko mx-auto mb-4 grid h-16 w-16 place-items-center font-display text-3xl">
          影
        </div>
        <h2 className="font-display text-4xl text-foreground">Time's up!</h2>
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
          <div className="text-[10px] uppercase tracking-[0.2em] text-foreground/50">
            Clones smashed
          </div>
        </div>
        <div>
          <div className="font-display text-5xl text-gold">{comboPeak}</div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-foreground/50">
            Best combo
          </div>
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
          Best score: 影 {best}
        </motion.p>
      )}

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => clones.start()}
        className="mt-8 rounded-full border-2 border-vermillion-bright/70 px-8 py-3 text-sm uppercase tracking-[0.2em] text-foreground hover:bg-vermillion/20"
      >
        Smash again
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function ClonesGame({ clones }: { clones: ClonesState }) {
  const { status } = clones;
  return (
    <AnimatePresence>
      {status === "idle" && (
        <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <IdleScreen clones={clones} />
        </motion.div>
      )}
      {status === "playing" && (
        <motion.div key="play" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <Arena clones={clones} />
        </motion.div>
      )}
      {status === "done" && (
        <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <ResultScreen clones={clones} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
