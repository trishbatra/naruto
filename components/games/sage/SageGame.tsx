"use client";

import { useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PixelNinja from "@/components/pixel/PixelNinja";
import { BrushStroke } from "@/components/icons";
import type { SageState } from "@/games/sage/types";

/* ------------------------------------------------------------------ */
/* Selection/Title Screen                                            */
/* ------------------------------------------------------------------ */
function TitleScreen({ sage }: { sage: SageState }) {
  return (
    <div className="mx-auto max-w-xl text-center">
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4 text-xs tracking-widest text-vermillion-bright uppercase"
      >
        Sage Training Ground
      </motion.p>
      <h2 className="font-display text-2xl text-foreground mb-4">
        Gather Nature Energy
      </h2>
      <p className="text-xs text-foreground/50 leading-relaxed mb-8 max-w-md mx-auto">
        Balance physical and spiritual chakra to absorb nature energy. Use the{" "}
        <span className="text-gold font-bold">Left/Right Arrow keys</span> or{" "}
        <span className="text-gold font-bold">A/D keys</span> to stay balanced. Do
        not drift too far, or you will turn into stone!
      </p>

      <div className="text-center mb-8">
        <p className="text-xs text-foreground/40">
          Best Speed Score: <span className="font-display text-gold">{sage.best}s</span>
        </p>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => sage.start()}
        className="px-10 py-4 font-display font-bold text-sm rounded-full border-2 border-gold text-foreground tracking-widest bg-black/40 hover:bg-gold/10"
      >
        START MEDITATION
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Balancing Stage                                                    */
/* ------------------------------------------------------------------ */
function BalancingStage({ sage }: { sage: SageState }) {
  const { balance, sageChakra, stability, timeLeftMs, shiftLeft, shiftRight } = sage;

  // Key listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        shiftLeft();
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        shiftRight();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [shiftLeft, shiftRight]);

  const isSweet = Math.abs(balance) <= 25;
  const timePct = Math.max(0, (timeLeftMs / 30000) * 100);

  return (
    <div className="mx-auto max-w-xl text-center">
      {/* Time & Stability Headers */}
      <div className="flex justify-between items-center px-4 mb-6">
        {/* Stability / Control meter */}
        <div className="text-left">
          <span className="text-[10px] text-foreground/40 block uppercase tracking-wider">
            Stability
          </span>
          <div className="h-2 w-32 bg-black/60 rounded-full overflow-hidden border border-gold-dim/20 mt-1">
            <div
              className="h-full bg-emerald-500 transition-all duration-150"
              style={{
                width: `${stability}%`,
                backgroundColor: stability < 40 ? "#ef4444" : "#10b981",
              }}
            />
          </div>
        </div>

        {/* Timer */}
        <div className="text-right">
          <span className="text-[10px] text-foreground/40 block uppercase tracking-wider">
            Timer
          </span>
          <span className="font-display text-lg text-gold">
            {(timeLeftMs / 1000).toFixed(1)}s
          </span>
        </div>
      </div>

      {/* Main Sage Meditation Circle */}
      <div className="relative h-64 w-full flex items-center justify-center border border-gold-dim/20 rounded-2xl bg-black/40 overflow-hidden py-8">
        {/* Sage Chakra ring loading indicator */}
        <div
          className="absolute inset-0 m-auto rounded-full pointer-events-none flex items-center justify-center"
          style={{
            width: "160px",
            height: "160px",
            border: "4px solid rgba(255,255,255,0.05)",
            borderTopColor: "rgba(239, 143, 58, 0.8)",
            transform: `rotate(${sageChakra * 3.6}deg)`,
            transition: "transform 0.15s ease-out",
          }}
        />

        {/* Glowing aura around ninja when in Sweet Spot */}
        <AnimatePresence>
          {isSweet && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
              exit={{ opacity: 0 }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute w-24 h-24 rounded-full bg-vermillion/20 blur-xl pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* The Meditating Ninja */}
        <motion.div
          animate={{
            rotate: balance * 0.25,
            y: [0, -4, 0],
          }}
          transition={{
            y: { repeat: Infinity, duration: 2, ease: "easeInOut" },
          }}
          className="relative z-10"
        >
          <PixelNinja id="naruto" scale={4} anim="float" />
        </motion.div>

        {/* Side Warning labels */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col items-center">
          <span className="text-[10px] uppercase font-bold text-foreground/30">
            Physical
          </span>
          <span className="text-xs font-kanji text-foreground/20">体</span>
        </div>
        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-center">
          <span className="text-[10px] uppercase font-bold text-foreground/30">
            Spiritual
          </span>
          <span className="text-xs font-kanji text-foreground/20">精</span>
        </div>
      </div>

      {/* Nature Energy Progress Bar */}
      <div className="mt-6 px-4">
        <div className="flex justify-between items-center mb-1 text-[10px] uppercase tracking-wider text-foreground/50">
          <span>Nature Energy</span>
          <span className="font-display text-vermillion-bright">
            {Math.floor(sageChakra)}%
          </span>
        </div>
        <div className="h-3 w-full bg-black/60 rounded-full overflow-hidden border border-gold-dim/20">
          <div
            className="h-full bg-gradient-to-r from-vermillion to-orange-400 transition-all duration-150"
            style={{ width: `${sageChakra}%` }}
          />
        </div>
      </div>

      {/* Balance Slider Beam */}
      <div className="mt-8 relative px-10">
        {/* Slider track */}
        <div className="h-2 w-full bg-black/50 rounded-full relative border border-gold-dim/15">
          {/* Sweet Spot indicator in middle */}
          <div className="absolute left-[37.5%] w-1/4 h-full bg-emerald-500/30 border-l border-r border-emerald-500/50" />

          {/* Drifting balance pointer */}
          <motion.div
            className="absolute w-4 h-4 -mt-1 -ml-2 rounded-full border border-white bg-gold"
            style={{
              left: `${50 + balance / 2}%`,
              boxShadow: "0 0 10px #f2c94a",
            }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
          />
        </div>

        {/* Buttons for touch/click support */}
        <div className="flex justify-between mt-6">
          <button
            type="button"
            onPointerDown={shiftLeft}
            className="px-6 py-2.5 text-xs font-display border border-gold-dim/30 bg-black/30 text-foreground/70 active:bg-gold/10 rounded-lg select-none outline-none"
          >
            ← LEAN PHYSICAL (A)
          </button>
          <button
            type="button"
            onPointerDown={shiftRight}
            className="px-6 py-2.5 text-xs font-display border border-gold-dim/30 bg-black/30 text-foreground/70 active:bg-gold/10 rounded-lg select-none outline-none"
          >
            LEAN SPIRITUAL (D) →
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Result Reveal Screen                                              */
/* ------------------------------------------------------------------ */
function ResultScreen({ sage }: { sage: SageState }) {
  const { status, best } = sage;
  const isWin = status === "sageMode";

  const color = isWin ? "#f2c94a" : "#8a8478";
  const kanji = isWin ? "仙" : "石";
  const title = isWin ? "Sage Mode Mastered!" : "Fleshed Out To Stone...";
  const desc = isWin
    ? "You successfully balanced your chakra flow and entered Sage Mode!"
    : "Your chakra went off balance. You turned into a stone frog statue.";

  return (
    <div className="relative mx-auto max-w-lg text-center">
      <motion.div
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 15 }}
      >
        <div
          className="hanko mx-auto mb-4 h-16 w-16 font-display text-3xl flex items-center justify-center text-black"
          style={{ background: color }}
        >
          {kanji}
        </div>
        <h2
          className="font-display text-3xl uppercase tracking-widest"
          style={{ color, textShadow: `0 0 25px ${color}55` }}
        >
          {title}
        </h2>
        <span className="mx-auto mt-3 block w-40" style={{ color }}>
          <BrushStroke className="h-2 w-full" />
        </span>
        <p className="text-xs text-foreground/50 mt-4 max-w-sm mx-auto">{desc}</p>
      </motion.div>

      {/* Render Stone/Sage Ninja display */}
      <div className="mt-8 flex justify-center items-center">
        <div
          style={{
            filter: isWin
              ? "drop-shadow(0 0 15px rgba(242,201,74,0.6))"
              : "grayscale(1) contrast(0.7) brightness(0.6)",
          }}
        >
          <PixelNinja id="naruto" scale={4.5} anim={isWin ? "float" : "calm"} />
        </div>
      </div>

      <p className="mt-6 text-xs text-gold/70">
        Best Speed Score: <span className="font-display text-gold">{best}s</span>
      </p>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => sage.restart()}
        className="mt-8 rounded-full border-2 border-vermillion-bright/70 px-8 py-3 text-sm uppercase tracking-[0.2em] text-foreground hover:bg-vermillion/20"
      >
        Try Again
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main Wrapper                                                       */
/* ------------------------------------------------------------------ */
export default function SageGame({ sage }: { sage: SageState }) {
  const { status } = sage;

  return (
    <AnimatePresence mode="wait">
      {status === "idle" && (
        <motion.div
          key="title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <TitleScreen sage={sage} />
        </motion.div>
      )}
      {status === "countdown" && (
        <motion.div
          key="cd"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid min-h-[300px] place-items-center"
        >
          <span className="font-display text-4xl text-vermillion-bright animate-ping">
            MEDITATING...
          </span>
        </motion.div>
      )}
      {status === "balancing" && (
        <motion.div
          key="balance"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <BalancingStage sage={sage} />
        </motion.div>
      )}
      {(status === "sageMode" || status === "frog") && (
        <motion.div
          key="result"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <ResultScreen sage={sage} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
