"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BrushStroke } from "@/components/icons";
import { ELEMENT_METADATA } from "@/games/scrollmatch/engine";
import type { ScrollMatchState } from "@/games/scrollmatch/types";

/* ------------------------------------------------------------------ */
/* Title/Start Screen                                                 */
/* ------------------------------------------------------------------ */
function TitleScreen({ game }: { game: ScrollMatchState }) {
  return (
    <div className="mx-auto max-w-xl text-center">
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4 text-xs tracking-widest text-vermillion-bright uppercase"
      >
        Tactical Scroll Training
      </motion.p>
      <h2 className="font-display text-2xl text-foreground mb-4">
        Elemental Scroll Match
      </h2>
      <p className="text-xs text-foreground/50 leading-relaxed mb-8 max-w-md mx-auto">
        Match three or more scrolls of the same nature element (Fire, Water,
        Earth, Lightning, Wind) to release elemental chakra. Score as many points
        as you can before the time runs out!
      </p>

      <div className="text-center mb-8">
        <p className="text-xs text-foreground/40">
          Target Score: <span className="text-gold font-bold">{game.targetScore}</span> · Best Score:{" "}
          <span className="font-display text-gold">🔥 {game.best}</span>
        </p>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => game.start()}
        className="px-10 py-4 font-display font-bold text-sm rounded-full border-2 border-gold text-foreground tracking-widest bg-black/40 hover:bg-gold/10"
      >
        BEGIN SEPARATION
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Playing Arena                                                     */
/* ------------------------------------------------------------------ */
function PlayingArena({ game }: { game: ScrollMatchState }) {
  const { grid, selectedCell, score, targetScore, timeLeftMs, durationMs, selectCell } = game;
  const timePct = Math.max(0, (timeLeftMs / durationMs) * 100);
  const lowTime = timeLeftMs <= 5000;

  return (
    <div className="mx-auto max-w-md text-center">
      {/* Score and Target Board */}
      <div className="flex justify-between items-center px-4 mb-6">
        <div>
          <span className="text-[10px] text-foreground/40 block uppercase tracking-wider">
            Score / Target
          </span>
          <span className="font-display text-lg text-foreground">
            {score} <span className="text-xs text-foreground/40">/ {targetScore}</span>
          </span>
        </div>
        <div>
          <span className="text-[10px] text-foreground/40 block uppercase tracking-wider">
            Time Left
          </span>
          <span
            className={`font-display text-lg ${
              lowTime ? "text-vermillion-bright animate-pulse" : "text-gold"
            }`}
          >
            {Math.ceil(timeLeftMs / 1000)}s
          </span>
        </div>
      </div>

      {/* Grid Container */}
      <div className="bg-black/40 border border-gold-dim/20 rounded-2xl p-4 aspect-square flex flex-col justify-between shadow-[inset_0_4px_20px_rgba(0,0,0,0.5)]">
        {grid.map((rowArr, rIdx) => (
          <div key={rIdx} className="flex justify-between h-[18%]">
            {rowArr.map((cell) => {
              const meta = ELEMENT_METADATA[cell.type];
              const isSelected = selectedCell?.row === cell.row && selectedCell?.col === cell.col;

              return (
                <motion.button
                  key={cell.id}
                  layoutId={cell.id}
                  onClick={() => selectCell(cell.row, cell.col)}
                  className={`w-[18%] h-full rounded-xl flex flex-col items-center justify-center border font-kanji text-xl transition-all cursor-pointer outline-none relative overflow-hidden`}
                  style={{
                    backgroundColor: meta.bg,
                    borderColor: isSelected ? "#f2c94a" : "rgba(194, 163, 90, 0.25)",
                    color: meta.color,
                    boxShadow: isSelected
                      ? "0 0 14px #f2c94a, inset 0 0 10px rgba(255,255,255,0.15)"
                      : "inset 0 0 6px rgba(255,255,255,0.05)",
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10">{meta.kanji}</span>
                  <span className="text-[7px] uppercase tracking-tighter text-foreground/30 absolute bottom-1 block">
                    {cell.type}
                  </span>
                </motion.button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="text-[10px] text-foreground/40 mt-4">
        Click a scroll, then click an adjacent scroll to swap them!
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Result Screen                                                      */
/* ------------------------------------------------------------------ */
function ResultScreen({ game }: { game: ScrollMatchState }) {
  const { status, score, targetScore, best } = game;
  const isWin = status === "won";
  const color = isWin ? "#5fd08a" : "#e2554a";
  const kanji = isWin ? "勝" : "敗";
  const title = isWin ? "Jutsu Unsealed!" : "Chakra Depleted...";
  const desc = isWin
    ? `Congratulations! You scored ${score} and passed your scroll sealing test.`
    : `You failed to meet the target score of ${targetScore}. Train harder!`;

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

      <div className="mt-8 flex flex-col items-center justify-center gap-2">
        <div className="text-sm text-foreground/60">
          Final Score: <span className="font-display text-xl text-foreground">{score}</span>
        </div>
        <div className="text-xs text-gold/70">
          Personal Best: 🔥 {best}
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
        Play Again
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main Wrapper                                                       */
/* ------------------------------------------------------------------ */
export default function ScrollMatchGame({ game }: { game: ScrollMatchState }) {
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
      {(status === "won" || status === "lost") && (
        <motion.div
          key="result"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <ResultScreen game={game} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
