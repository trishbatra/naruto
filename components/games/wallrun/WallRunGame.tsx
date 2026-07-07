"use client";

import { useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PixelNinja from "@/components/pixel/PixelNinja";
import { BrushStroke } from "@/components/icons";
import type { WallRunState } from "@/games/wallrun/types";

/* ------------------------------------------------------------------ */
/* Title/Start Screen                                                 */
/* ------------------------------------------------------------------ */
function TitleScreen({ game }: { game: WallRunState }) {
  return (
    <div className="mx-auto max-w-xl text-center">
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4 text-xs tracking-widest text-vermillion-bright uppercase"
      >
        Chakra Control Training
      </motion.p>
      <h2 className="font-display text-2xl text-foreground mb-4">
        Shinobi Wall Run
      </h2>
      <p className="text-xs text-foreground/50 leading-relaxed mb-8 max-w-md mx-auto">
        Run up the giant trees in the Forest of Death! Dodge incoming branches,
        paper bombs, and kunai. Tap <span className="text-gold font-bold">Spacebar</span> or{" "}
        <span className="text-gold font-bold">Click</span> to switch trunks. Collect blue
        scrolls to activate invincibility!
      </p>

      <div className="text-center mb-8">
        <p className="text-xs text-foreground/40">
          Best Distance: <span className="font-display text-gold">{game.best}m</span>
        </p>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => game.start()}
        className="px-10 py-4 font-display font-bold text-sm rounded-full border-2 border-gold text-foreground tracking-widest bg-black/40 hover:bg-gold/10"
      >
        START CLIMBING
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Playing Arena                                                     */
/* ------------------------------------------------------------------ */
function PlayingArena({ game }: { game: WallRunState }) {
  const { lane, obstacles, scrolls, score, lives, boostProgress, isBoosting, jump } = game;

  // Space key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [jump]);

  return (
    <div className="mx-auto max-w-sm text-center">
      {/* HUD (Lives and Distance) */}
      <div className="flex justify-between items-center px-4 mb-4">
        <div>
          <span className="text-[10px] text-foreground/40 block uppercase tracking-wider">
            Distance
          </span>
          <span className="font-display text-lg text-foreground">{score}m</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-foreground/40 block uppercase tracking-wider mb-1">
            Lives
          </span>
          <div className="flex gap-1 text-sm">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className="transition-opacity duration-200" style={{ opacity: i < lives ? 1 : 0.2 }}>
                ❤️
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Boost gauge */}
      <div className="px-4 mb-4">
        <div className="flex justify-between text-[8px] uppercase text-foreground/40 mb-1">
          <span>Chakra Boost</span>
          <span className={isBoosting ? "text-cyan-400 animate-pulse font-bold" : ""}>
            {isBoosting ? "INVINCIBLE!" : `${boostProgress}%`}
          </span>
        </div>
        <div className="h-1.5 w-full bg-black/60 rounded-full overflow-hidden border border-gold-dim/15">
          <div
            className={`h-full transition-all duration-150 ${
              isBoosting
                ? "bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
                : "bg-gradient-to-r from-blue-500 to-cyan-400"
            }`}
            style={{ width: `${boostProgress}%` }}
          />
        </div>
      </div>

      {/* Vertical Run Track */}
      <button
        onClick={jump}
        className="w-full h-96 relative border border-gold-dim/20 rounded-2xl bg-slate-950/70 overflow-hidden outline-none cursor-pointer select-none"
      >
        {/* Parallax trunk indicators */}
        <div className="absolute left-0 top-0 bottom-0 w-[15%] bg-amber-950/40 border-r border-amber-900/30" />
        <div className="absolute right-0 top-0 bottom-0 w-[15%] bg-amber-950/40 border-l border-amber-900/30" />

        {/* Tree branch decorations inside tree walls */}
        <div className="absolute left-2 top-10 text-xs opacity-20">🍃</div>
        <div className="absolute left-2 top-40 text-xs opacity-20">🍃</div>
        <div className="absolute left-2 top-70 text-xs opacity-20">🍃</div>
        <div className="absolute right-2 top-20 text-xs opacity-20">🍃</div>
        <div className="absolute right-2 top-50 text-xs opacity-20">🍃</div>
        <div className="absolute right-2 top-80 text-xs opacity-20">🍃</div>

        {/* Obstacles rendering */}
        {obstacles.map((o) => {
          let emoji = "🪵";
          if (o.type === "bomb") emoji = "💣";
          if (o.type === "kunai") emoji = "🗡️";

          return (
            <div
              key={o.id}
              className="absolute text-xl"
              style={{
                top: `${o.y}%`,
                left: o.lane === "left" ? "8%" : "84%",
                transform: "translateX(-50%)",
              }}
            >
              {emoji}
            </div>
          );
        })}

        {/* Scrolls rendering */}
        {scrolls.map((s) => (
          <div
            key={s.id}
            className="absolute text-xl animate-bounce"
            style={{
              top: `${s.y}%`,
              left: s.lane === "left" ? "8%" : "84%",
              transform: "translateX(-50%)",
            }}
          >
            📜
          </div>
        ))}

        {/* Running Ninja Sprite */}
        <motion.div
          animate={{
            left: lane === "left" ? "12%" : "88%",
            scaleX: lane === "left" ? 1 : -1,
          }}
          transition={{ type: "spring", stiffness: 320, damping: 20 }}
          className="absolute bottom-[10%] -ml-5 z-10"
          style={{
            filter: isBoosting ? "drop-shadow(0 0 10px #22d3ee) brightness(1.2)" : "none",
          }}
        >
          <PixelNinja id="naruto" scale={2.8} anim="energetic" />
        </motion.div>
      </button>

      <div className="text-[10px] text-foreground/30 mt-3">
        Tap spacebar or click arena to switch tree trunks!
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Game Over Screen                                                   */
/* ------------------------------------------------------------------ */
function GameOverScreen({ game }: { game: WallRunState }) {
  const { score, best } = game;
  return (
    <div className="relative mx-auto max-w-lg text-center">
      <motion.div
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 15 }}
      >
        <div className="hanko mx-auto mb-4 h-16 w-16 font-display text-3xl flex items-center justify-center bg-red-500 text-black">
          敗
        </div>
        <h2 className="font-display text-3xl uppercase tracking-widest text-red-500">
          Training Failed
        </h2>
        <span className="mx-auto mt-3 block w-40 text-red-500">
          <BrushStroke className="h-2 w-full" />
        </span>
        <p className="text-xs text-foreground/50 mt-4 max-w-sm mx-auto">
          You lost balance and collided too many times. Return to training!
        </p>
      </motion.div>

      <div className="mt-8 flex flex-col items-center justify-center gap-2">
        <div className="text-sm text-foreground/60">
          Climbed Distance: <span className="font-display text-xl text-foreground">{score}m</span>
        </div>
        <div className="text-xs text-gold/70">
          Personal Best: 🔥 {best}m
        </div>
      </div>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => game.restart()}
        className="mt-8 rounded-full border-2 border-vermillion-bright/70 px-8 py-3 text-sm uppercase tracking-[0.2em] text-foreground hover:bg-vermillion/20"
      >
        Climb Again
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main Wrapper                                                       */
/* ------------------------------------------------------------------ */
export default function WallRunGame({ game }: { game: WallRunState }) {
  const { status } = game;

  return (
    <AnimatePresence mode="wait">
      {status === "idle" && (
        <motion.div
          key="title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <TitleScreen game={game} />
        </motion.div>
      )}
      {status === "playing" && (
        <motion.div
          key="play"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <PlayingArena game={game} />
        </motion.div>
      )}
      {status === "gameover" && (
        <motion.div
          key="gameover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <GameOverScreen game={game} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
