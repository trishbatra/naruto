"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PixelNinja from "@/components/pixel/PixelNinja";
import { BrushStroke } from "@/components/icons";
import { COSTS } from "@/games/defense/engine";
import type { DefenseState } from "@/games/defense/types";

/* ------------------------------------------------------------------ */
/* Title/Start Screen                                                 */
/* ------------------------------------------------------------------ */
function TitleScreen({ game }: { game: DefenseState }) {
  return (
    <div className="mx-auto max-w-xl text-center">
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4 text-xs tracking-widest text-vermillion-bright uppercase"
      >
        Konoha Defense Garrison
      </motion.p>
      <h2 className="font-display text-2xl text-foreground mb-4">
        Summoning Sealing Defense
      </h2>
      <p className="text-xs text-foreground/50 leading-relaxed mb-8 max-w-md mx-auto">
        Protect the Leaf Village gate from incoming summoned giant snakes and rogue
        ninjas! Spend chakra energy to summon Toads, set explosive tags, or cast
        wind vortexes. Don't let the Gate health reach zero!
      </p>

      <div className="text-center mb-8">
        <p className="text-xs text-foreground/40">
          Best Survival Gate HP: <span className="font-display text-gold">🔥 {game.best}%</span>
        </p>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => game.start()}
        className="px-10 py-4 font-display font-bold text-sm rounded-full border-2 border-gold text-foreground tracking-widest bg-black/40 hover:bg-gold/10"
      >
        DEFEND GATE
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Playing Arena                                                     */
/* ------------------------------------------------------------------ */
type PlacementMode = "toad" | "trap" | "vortex" | null;

function PlayingArena({ game }: { game: DefenseState }) {
  const { gateHp, energy, enemies, units, timeLeftMs, durationMs, summonToad, placeTrap, windVortex } = game;
  const [mode, setMode] = useState<PlacementMode>(null);

  const handleActionClick = (action: PlacementMode) => {
    setMode((prev) => (prev === action ? null : action));
  };

  const handleLaneClick = (lane: number) => {
    if (!mode) return;
    if (mode === "toad") summonToad(lane);
    if (mode === "trap") placeTrap(lane);
    if (mode === "vortex") windVortex(lane);
    setMode(null);
  };

  const selectDesc = {
    toad: "Select a lane to summon a Battle Toad (cost: 40)",
    trap: "Select a lane to set an Explosive Tag Trap (cost: 20)",
    vortex: "Select a lane to cast a Wind Vortex pushback (cost: 30)",
  };

  return (
    <div className="mx-auto max-w-xl text-center">
      {/* HUD Bar */}
      <div className="flex justify-between items-center px-4 mb-4">
        {/* Gate Health */}
        <div className="text-left">
          <span className="text-[10px] text-foreground/40 block uppercase tracking-wider">
            Gate HP
          </span>
          <div className="h-2 w-32 bg-black/60 rounded-full overflow-hidden border border-gold-dim/20 mt-1">
            <div
              className="h-full bg-red-500 transition-all duration-150"
              style={{ width: `${gateHp}%` }}
            />
          </div>
          <span className="text-[10px] text-red-400 mt-1 block">{gateHp}% left</span>
        </div>

        {/* Time Remaining */}
        <div className="text-right">
          <span className="text-[10px] text-foreground/40 block uppercase tracking-wider">
            Wave Timer
          </span>
          <span className="font-display text-lg text-gold">
            {Math.ceil(timeLeftMs / 1000)}s
          </span>
        </div>
      </div>

      {/* Chakra Energy Bar */}
      <div className="px-4 mb-6">
        <div className="flex justify-between text-[9px] uppercase text-foreground/40 mb-1">
          <span>Chakra Energy</span>
          <span className="font-display text-cyan-400">{Math.floor(energy)}%</span>
        </div>
        <div className="h-1.5 w-full bg-black/60 rounded-full overflow-hidden border border-gold-dim/15">
          <div
            className="h-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] transition-all duration-150"
            style={{ width: `${energy}%` }}
          />
        </div>
      </div>

      {/* Helper Banner for placement mode */}
      <div className="h-6 mb-2">
        <AnimatePresence mode="wait">
          {mode && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs text-gold font-bold animate-pulse"
            >
              {selectDesc[mode]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Lane Stage */}
      <div className="relative border border-gold-dim/20 rounded-2xl bg-black/40 overflow-hidden shadow-[inset_0_4px_20px_rgba(0,0,0,0.6)]">
        {/* Leaf Gate line on left */}
        <div className="absolute left-[10%] top-0 bottom-0 w-1 border-r border-dashed border-red-500 z-10" />
        <div className="absolute left-0 top-0 bottom-0 w-[10%] bg-red-950/20 flex items-center justify-center font-display text-[9px] text-red-400 uppercase tracking-widest writing-vertical">
          GATE
        </div>

        {/* The 3 Lanes */}
        {Array.from({ length: 3 }).map((_, laneIdx) => {
          const laneEnemies = enemies.filter((e) => e.lane === laneIdx);
          const laneUnits = units.filter((u) => u.lane === laneIdx);

          return (
            <button
              key={laneIdx}
              type="button"
              onClick={() => handleLaneClick(laneIdx)}
              disabled={!mode}
              className={`w-full h-24 flex items-center relative border-b border-gold-dim/10 outline-none text-left select-none ${
                mode ? "hover:bg-gold/5 cursor-pointer" : ""
              } ${laneIdx === 2 ? "border-b-0" : ""}`}
              style={{
                backgroundColor: mode ? "rgba(242,201,74,0.02)" : "transparent",
              }}
            >
              {/* Lane ID tag */}
              <div className="absolute left-[12%] text-[9px] text-foreground/20 font-bold">
                LANE {laneIdx + 1}
              </div>

              {/* Render Defense Units */}
              {laneUnits.map((u) => {
                const isToad = u.type === "toad";
                return (
                  <div
                    key={u.id}
                    className="absolute flex flex-col items-center z-10"
                    style={{ left: `${u.x}%`, transform: "translateX(-50%)" }}
                  >
                    {isToad ? (
                      <div className="flex flex-col items-center">
                        <span className="text-2xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                          🐸
                        </span>
                        {/* HP bar */}
                        <div className="h-0.5 w-6 bg-black/60 rounded-full overflow-hidden mt-1">
                          <div
                            className="h-full bg-emerald-500"
                            style={{ width: `${(u.hp / u.maxHp) * 100}%` }}
                          />
                        </div>
                      </div>
                    ) : (
                      <span className="text-xl animate-pulse">💥</span>
                    )}
                  </div>
                );
              })}

              {/* Render Enemies */}
              {laneEnemies.map((e) => {
                let emoji = "🥷";
                if (e.type === "boss") emoji = "🐍";
                if (e.type === "summon") emoji = "🦅";

                return (
                  <div
                    key={e.id}
                    className="absolute flex flex-col items-center z-10"
                    style={{ left: `${e.x}%`, transform: "translateX(-50%)" }}
                  >
                    <span className={`${e.type === "boss" ? "text-3xl" : "text-xl"} drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]`}>
                      {emoji}
                    </span>
                    {/* Enemy HP bar */}
                    <div className="h-0.5 w-5 bg-black/60 rounded-full overflow-hidden mt-1">
                      <div
                        className="h-full bg-red-500"
                        style={{ width: `${(e.hp / e.maxHp) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </button>
          );
        })}
      </div>

      {/* Control Actions Panel */}
      <div className="grid grid-cols-3 gap-3 mt-6">
        <button
          type="button"
          onClick={() => handleActionClick("toad")}
          disabled={energy < COSTS.toad}
          className={`flex flex-col items-center gap-1 rounded-xl border p-3 cursor-pointer outline-none transition-colors ${
            mode === "toad"
              ? "border-vermillion-bright bg-vermillion/10"
              : "border-gold-dim/20 bg-black/30 hover:border-gold-dim/60"
          } disabled:opacity-40 disabled:cursor-not-allowed`}
        >
          <span className="text-xl">🐸</span>
          <span className="text-[10px] uppercase font-bold text-foreground">Toad</span>
          <span className="text-[8px] text-cyan-400">Cost: 40</span>
        </button>

        <button
          type="button"
          onClick={() => handleActionClick("trap")}
          disabled={energy < COSTS.trap}
          className={`flex flex-col items-center gap-1 rounded-xl border p-3 cursor-pointer outline-none transition-colors ${
            mode === "trap"
              ? "border-vermillion-bright bg-vermillion/10"
              : "border-gold-dim/20 bg-black/30 hover:border-gold-dim/60"
          } disabled:opacity-40 disabled:cursor-not-allowed`}
        >
          <span className="text-xl">💥</span>
          <span className="text-[10px] uppercase font-bold text-foreground">Tag Trap</span>
          <span className="text-[8px] text-cyan-400">Cost: 20</span>
        </button>

        <button
          type="button"
          onClick={() => handleActionClick("vortex")}
          disabled={energy < COSTS.vortex}
          className={`flex flex-col items-center gap-1 rounded-xl border p-3 cursor-pointer outline-none transition-colors ${
            mode === "vortex"
              ? "border-vermillion-bright bg-vermillion/10"
              : "border-gold-dim/20 bg-black/30 hover:border-gold-dim/60"
          } disabled:opacity-40 disabled:cursor-not-allowed`}
        >
          <span className="text-xl">🌪️</span>
          <span className="text-[10px] uppercase font-bold text-foreground">Vortex</span>
          <span className="text-[8px] text-cyan-400">Cost: 30</span>
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Result Reveal Screen                                              */
/* ------------------------------------------------------------------ */
function ResultScreen({ game }: { game: DefenseState }) {
  const { status, gateHp, best } = game;
  const isWin = status === "won";
  const color = isWin ? "#5fd08a" : "#e2554a";
  const kanji = isWin ? "勝" : "敗";
  const title = isWin ? "Defense Succeeded!" : "Leaf Gate Breached...";
  const desc = isWin
    ? `Excellent defense! You protected the village gate with ${gateHp}% health remaining.`
    : `The gate HP dropped to zero and rogue forces broke through the perimeter defense.`;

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
          Gate Remaining HP: <span className="font-display text-xl text-foreground">{gateHp}%</span>
        </div>
        <div className="text-xs text-gold/70">
          Personal Best: 🔥 {best}% HP remaining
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
        Defend Again
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main Wrapper                                                       */
/* ------------------------------------------------------------------ */
export default function DefenseGame({ game }: { game: DefenseState }) {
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
