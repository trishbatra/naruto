"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import PixelNinja from "@/components/pixel/PixelNinja";
import { BrushStroke } from "@/components/icons";
import { ROSTER_FIGHTERS, Fighter } from "@/components/pixel/fighters";
import type { ClashState } from "@/games/clash/types";

/* ------------------------------------------------------------------ */
/* Selection Screen                                                   */
/* ------------------------------------------------------------------ */
function SelectScreen({ clash }: { clash: ClashState }) {
  const handleSelect = (p: Fighter) => {
    // Select a random rival from the remaining roster
    const pool = ROSTER_FIGHTERS.filter((f) => f.id !== p.id);
    const r = pool[Math.floor(Math.random() * pool.length)] || p;
    clash.start(p, r);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 text-center text-sm text-foreground/60 animate-pulse"
      >
        Choose your shinobi to begin the Jutsu Clash! · Streak Best:{" "}
        <span className="font-display text-gold">🔥 {clash.best}</span>
      </motion.p>
      <motion.div
        className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.02 } } }}
      >
        {ROSTER_FIGHTERS.map((f) => (
          <motion.button
            key={f.id}
            variants={{
              hidden: { opacity: 0, y: 14, scale: 0.9 },
              show: { opacity: 1, y: 0, scale: 1 },
            }}
            whileHover={{ y: -4, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelect(f)}
            className="group flex flex-col items-center gap-1 rounded-lg border border-gold-dim/25 bg-black/25 p-2 transition-colors hover:border-vermillion-bright"
            style={{ boxShadow: `inset 0 -18px 30px -24px ${f.accent}` }}
            title={f.name}
          >
            <span className="grid h-12 w-full place-items-end overflow-hidden">
              <PixelNinja
                id={f.id}
                scale={3.2}
                anim={f.anim}
                name={f.name}
                team={f.team}
                village={f.village}
              />
            </span>
            <span className="text-[9px] text-foreground/70 group-hover:text-vermillion-bright truncate max-w-full">
              {f.short}
            </span>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Countdown Screen                                                  */
/* ------------------------------------------------------------------ */
function Countdown({ n }: { n: number }) {
  return (
    <div className="grid min-h-[300px] place-items-center">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={n}
          initial={{ scale: 2.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.3, opacity: 0 }}
          transition={{ type: "spring", stiffness: 450, damping: 20 }}
          className="relative grid place-items-center"
        >
          <motion.span
            key={`ring-${n}`}
            className="absolute h-40 w-40 rounded-full border-4 border-vermillion-bright/50"
            initial={{ scale: 0.4, opacity: 0.9 }}
            animate={{ scale: 1.8, opacity: 0 }}
            transition={{ duration: 0.8 }}
          />
          <span
            className="font-display text-8xl leading-none text-vermillion-bright"
            style={{ textShadow: "0 0 30px rgba(255,143,51,0.6)" }}
          >
            {n}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Combat / Clash Arena                                               */
/* ------------------------------------------------------------------ */
function Arena({ clash }: { clash: ClashState }) {
  const { player, rival, position, timeLeftMs, durationMs, status, mash } = clash;
  const buttonControls = useAnimationControls();
  const clashNodeControls = useAnimationControls();

  const handleMash = useCallback(() => {
    if (status !== "fighting") return;
    mash();
    buttonControls.start({
      scale: [1, 0.9, 1.05, 1],
      transition: { duration: 0.15 },
    });
    clashNodeControls.start({
      scale: [1, 1.3, 1],
      transition: { duration: 0.1 },
    });
    // Trigger small body screen shake
    document.body.classList.add("shake");
    setTimeout(() => document.body.classList.remove("shake"), 100);
  }, [status, mash, buttonControls, clashNodeControls]);

  // Spacebar mashing listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        handleMash();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleMash]);

  if (!player || !rival) return null;

  const timePct = Math.max(0, (timeLeftMs / durationMs) * 100);
  const lowTime = timeLeftMs <= 3000;

  // Signatures
  const playerJutsu = player.jutsuList[0] || "Rasengan";
  const rivalJutsu = rival.jutsuList[0] || "Chidori";

  return (
    <div className="mx-auto max-w-xl text-center">
      {/* Visual Header */}
      <div className="flex items-center justify-between px-4">
        <div>
          <span
            className="font-display text-sm tracking-widest block"
            style={{ color: player.accent }}
          >
            {player.name}
          </span>
          <span className="text-[10px] text-foreground/40">{playerJutsu}</span>
        </div>
        <div className="text-xl font-kanji text-vermillion-bright">VS</div>
        <div>
          <span
            className="font-display text-sm tracking-widest block"
            style={{ color: rival.accent }}
          >
            {rival.name}
          </span>
          <span className="text-[10px] text-foreground/40">{rivalJutsu}</span>
        </div>
      </div>

      {/* Timer Bar */}
      <div className="mt-4 h-1.5 w-full bg-black/40 overflow-hidden rounded-full border border-gold-dim/15">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: lowTime
              ? "#ff5a3c"
              : "linear-gradient(90deg, #4dc3ff, #ff8f33)",
          }}
          animate={{ width: `${timePct}%` }}
          transition={{ width: { duration: 0.1, ease: "linear" } }}
        />
      </div>
      <div className="text-[10px] text-foreground/40 mt-1">
        {(timeLeftMs / 1000).toFixed(1)}s left
      </div>

      {/* Arena Stage */}
      <div className="relative mt-8 min-h-[180px] w-full flex items-center justify-between border border-gold-dim/20 rounded-2xl bg-black/40 p-6 overflow-hidden">
        {/* Left Side: Player Ninja */}
        <div className="flex flex-col items-center">
          <motion.div
            animate={{
              x: [0, Math.max(0, (50 - position) * 0.8), 0],
            }}
            transition={{ repeat: Infinity, duration: 0.2 }}
            className="scale-x-[-1]"
          >
            <PixelNinja id={player.id} scale={4} anim="energetic" />
          </motion.div>
          <div
            className="text-[10px] px-2 py-0.5 rounded border mt-2 border-gold-dim/30 bg-black/30"
            style={{ color: player.accent }}
          >
            {playerJutsu}
          </div>
        </div>

        {/* The Clash Energy Line */}
        <div className="absolute left-1/4 right-1/4 top-1/2 -translate-y-1/2 flex items-center">
          {/* Energy Path Line */}
          <div className="relative w-full h-1 bg-white/20 rounded-full">
            {/* The Clash Point Node */}
            <motion.div
              animate={clashNodeControls}
              className="absolute w-6 h-6 -mt-2.5 -ml-3 rounded-full flex items-center justify-center"
              style={{
                left: `${100 - position}%`,
                background: `radial-gradient(circle, #fff 0%, ${player.accent} 50%, ${rival.accent} 100%)`,
                boxShadow: `0 0 20px 4px #fff, 0 0 40px 10px ${player.accent}, 0 0 60px 15px ${rival.accent}`,
              }}
            />
          </div>
        </div>

        {/* Right Side: Rival Ninja */}
        <div className="flex flex-col items-center">
          <motion.div
            animate={{
              x: [0, -Math.max(0, (position - 50) * 0.8), 0],
            }}
            transition={{ repeat: Infinity, duration: 0.2 }}
          >
            <PixelNinja id={rival.id} scale={4} anim="energetic" />
          </motion.div>
          <div
            className="text-[10px] px-2 py-0.5 rounded border mt-2 border-gold-dim/30 bg-black/30"
            style={{ color: rival.accent }}
          >
            {rivalJutsu}
          </div>
        </div>
      </div>

      {/* Mash Action Button */}
      <div className="mt-8">
        <motion.button
          type="button"
          onPointerDown={handleMash}
          animate={buttonControls}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-4 font-display font-bold text-lg rounded-full border-2 bg-gradient-to-r from-vermillion/40 to-vermillion-bright/20 border-vermillion-bright text-foreground tracking-widest cursor-pointer outline-none shadow-[0_0_20px_rgba(239,143,58,0.25)]"
        >
          MASH SPACE / TAP
        </motion.button>
        <div className="text-[10px] text-foreground/40 mt-3">
          Mash as fast as possible to overwhelm your opponent's chakra!
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Result Screen                                                      */
/* ------------------------------------------------------------------ */
function ResultScreen({ clash }: { clash: ClashState }) {
  const { player, rival, status } = clash;
  const isWin = status === "won";
  const color = isWin ? "#5fd08a" : "#e2554a";
  const kanji = isWin ? "勝" : "敗";
  const title = isWin ? "Chakra Overwhelmed!" : "Jutsu Fizzled...";

  return (
    <div className="relative mx-auto max-w-lg text-center">
      <motion.div
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 250, damping: 15 }}
      >
        <div
          className="hanko mx-auto mb-4 h-16 w-16 font-display text-3xl flex items-center justify-center text-black"
          style={{ background: color }}
        >
          {kanji}
        </div>
        <h2
          className="font-display text-4xl uppercase tracking-widest"
          style={{ color, textShadow: `0 0 25px ${color}55` }}
        >
          {title}
        </h2>
        <span className="mx-auto mt-3 block w-40" style={{ color }}>
          <BrushStroke className="h-2 w-full" />
        </span>
      </motion.div>

      {/* Fighters display */}
      <div className="mt-8 flex justify-center items-center gap-12">
        <div className="flex flex-col items-center">
          <PixelNinja id={player?.id || "naruto"} scale={3} />
          <span className="text-xs mt-2 text-foreground/50">You</span>
        </div>
        <span className="text-xl font-kanji text-foreground/30">VS</span>
        <div className="flex flex-col items-center">
          <PixelNinja id={rival?.id || "sasuke"} scale={3} />
          <span className="text-xs mt-2 text-foreground/50">Rival</span>
        </div>
      </div>

      <p className="mt-6 text-xs text-gold/70">
        Consecutive Win Streak: 🔥 {clash.best}
      </p>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => clash.restart()}
        className="mt-8 rounded-full border-2 border-vermillion-bright/70 px-8 py-3 text-sm uppercase tracking-[0.2em] text-foreground hover:bg-vermillion/20"
      >
        Clash Again
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main Wrapper                                                       */
/* ------------------------------------------------------------------ */
export default function ClashGame({ clash }: { clash: ClashState }) {
  const { status } = clash;

  return (
    <AnimatePresence mode="wait">
      {status === "select" && (
        <motion.div
          key="select"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <SelectScreen clash={clash} />
        </motion.div>
      )}
      {status === "countdown" && (
        <motion.div
          key="cd"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Countdown n={clash.countdown} />
        </motion.div>
      )}
      {status === "fighting" && (
        <motion.div
          key="fight"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Arena clash={clash} />
        </motion.div>
      )}
      {(status === "won" || status === "lost") && (
        <motion.div
          key="result"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <ResultScreen clash={clash} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
