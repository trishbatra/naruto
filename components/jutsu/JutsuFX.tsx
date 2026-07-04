"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { playJutsu, type JutsuSound } from "../rasengan/sound";

/** Fire a brief whole-screen shake via a body class (keyframe in globals.css). */
function shakeScreen() {
  if (typeof document === "undefined") return;
  const b = document.body;
  b.classList.remove("shake");
  // reflow so re-adding restarts the animation
  void b.offsetWidth;
  b.classList.add("shake");
  window.setTimeout(() => b.classList.remove("shake"), 520);
}

// deterministic pseudo-random keyed on an index — keeps render pure while still
// looking scattered (React lint forbids Math.random during render).
function prand(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const NAME: Record<JutsuSound, { kanji: string; label: string }> = {
  fire: { kanji: "火遁", label: "FIRE RELEASE" },
  lightning: { kanji: "千鳥", label: "CHIDORI" },
  rasengan: { kanji: "螺旋丸", label: "RASENGAN" },
  clone: { kanji: "影分身", label: "SHADOW CLONE" },
  summon: { kanji: "口寄せ", label: "SUMMONING" },
  transform: { kanji: "変化", label: "TRANSFORM" },
};

/**
 * A full-screen jutsu effect. Mounts, plays sound + screen-shake, runs its
 * flavour animation, then calls `onDone` after ~1.3s so the parent can unmount.
 */
export default function JutsuFX({
  kind,
  onDone,
}: {
  kind: JutsuSound;
  onDone: () => void;
}) {
  useEffect(() => {
    playJutsu(kind);
    shakeScreen();
    const t = window.setTimeout(onDone, 1350);
    return () => window.clearTimeout(t);
  }, [kind, onDone]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[950] overflow-hidden">
      <Effect kind={kind} />

      {/* jutsu name flash */}
      <motion.div
        className="absolute inset-0 grid place-items-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.8, 1, 1, 1.1] }}
        transition={{ duration: 1.3, times: [0, 0.2, 0.7, 1] }}
      >
        <div className="text-center mix-blend-screen">
          <p className="font-display text-[15vw] font-bold leading-none tracking-tight text-white drop-shadow-[0_0_30px_rgba(255,143,51,0.7)] sm:text-[10rem]">
            {NAME[kind].kanji}
          </p>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.6em] text-white/80 sm:text-sm">
            {NAME[kind].label}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function Effect({ kind }: { kind: JutsuSound }) {
  switch (kind) {
    case "fire":
      return <FireFX />;
    case "lightning":
      return <LightningFX />;
    case "rasengan":
      return <RasenganFX />;
    case "clone":
      return <CloneFX />;
    case "summon":
      return <SummonFX />;
    case "transform":
      return <TransformFX />;
  }
}

/* ---------- individual effects ---------- */

function FireFX() {
  return (
    <>
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, #fff2c4 0%, #ffb14a 25%, #ef7d1a 45%, #c2352a 65%, rgba(60,10,0,0) 78%)",
        }}
        initial={{ width: 0, height: 0, opacity: 0.9 }}
        animate={{ width: "160vmax", height: "160vmax", opacity: [0.9, 0.8, 0] }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      />
      {[...Array(22)].map((_, i) => {
        const a = (i / 22) * Math.PI * 2;
        return (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-vermillion-bright"
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{
              x: Math.cos(a) * (window.innerWidth * 0.5),
              y: Math.sin(a) * (window.innerHeight * 0.5) - 60,
              opacity: 0,
              scale: 0.2,
            }}
            transition={{ duration: 0.9 + prand(i) * 0.4, ease: "easeOut" }}
          />
        );
      })}
    </>
  );
}

function LightningFX() {
  return (
    <>
      <motion.div
        className="absolute inset-0 bg-chakra/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.7, 0, 0.5, 0, 0.3, 0] }}
        transition={{ duration: 0.9, times: [0, 0.1, 0.2, 0.35, 0.5, 0.65, 1] }}
      />
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        {[...Array(7)].map((_, i) => {
          const x = 8 + i * 13 + prand(i) * 6;
          const jags = Array.from({ length: 6 }, (_, k) => {
            const yy = (k / 6) * 100;
            const xx = x + (prand(i * 10 + k) * 10 - 5);
            return `${xx}vw ${yy}vh`;
          }).join(" L ");
          return (
            <motion.path
              key={i}
              d={`M ${jags}`}
              fill="none"
              stroke={i % 2 ? "#bfeaff" : "#4dc3ff"}
              strokeWidth={2}
              style={{ filter: "drop-shadow(0 0 6px #4dc3ff)" }}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            />
          );
        })}
      </svg>
    </>
  );
}

function RasenganFX() {
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      initial={{ width: 20, height: 20, opacity: 0.6 }}
      animate={{
        width: ["20px", "44vmin", "40vmin"],
        height: ["20px", "44vmin", "40vmin"],
        opacity: [0.6, 1, 0],
      }}
      transition={{ duration: 1.25, ease: "easeOut", times: [0, 0.55, 1] }}
    >
      <div className="rasengan-ball h-full w-full" />
    </motion.div>
  );
}

function NinjaSilhouette({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 60" className={className} fill="currentColor">
      <circle cx="20" cy="12" r="8" />
      <path d="M8 26c0-5 5-8 12-8s12 3 12 8v14c0 4-3 6-6 6H14c-3 0-6-2-6-6z" />
      <rect x="6" y="30" width="6" height="16" rx="3" />
      <rect x="28" y="30" width="6" height="16" rx="3" />
      <rect x="12" y="44" width="7" height="16" rx="3" />
      <rect x="21" y="44" width="7" height="16" rx="3" />
    </svg>
  );
}

function CloneFX() {
  const spots = [-38, -20, 0, 20, 38];
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative h-[40vh] w-full">
        {spots.map((dx, i) => (
          <motion.div
            key={i}
            className="absolute bottom-0 left-1/2 text-vermillion-bright/80"
            style={{ x: `${dx}vw` }}
            initial={{ opacity: 0, scale: 0.4, y: 20 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.4, 1, 1, 1.1], y: [20, 0, 0, -10] }}
            transition={{ duration: 1.2, delay: Math.abs(dx) / 120 }}
          >
            <NinjaSilhouette className="h-[34vh] w-auto -translate-x-1/2 drop-shadow-[0_0_20px_rgba(239,125,26,0.5)]" />
          </motion.div>
        ))}
        {/* poof smoke */}
        {[...Array(10)].map((_, i) => (
          <motion.span
            key={`s${i}`}
            className="absolute bottom-10 left-1/2 h-16 w-16 rounded-full bg-white/25 blur-lg"
            initial={{ x: 0, opacity: 0.5, scale: 0.3 }}
            animate={{
              x: `${prand(i) * 80 - 40}vw`,
              opacity: 0,
              scale: 1.4,
            }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        ))}
      </div>
    </div>
  );
}

function SummonFX() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <motion.div
        className="relative grid h-[60vmin] w-[60vmin] place-items-center"
        initial={{ opacity: 0, rotate: -30, scale: 0.6 }}
        animate={{ opacity: [0, 1, 1, 0], rotate: [-30, 0, 0, 20], scale: [0.6, 1, 1, 1.1] }}
        transition={{ duration: 1.3 }}
      >
        <div className="absolute inset-0 rounded-full border-2 border-vermillion/70" />
        <div className="absolute inset-[12%] rounded-full border border-gold/60" />
        <div className="absolute inset-[26%] rounded-full border border-vermillion/50" />
        {/* radiating seal script */}
        {[...Array(12)].map((_, i) => (
          <span
            key={i}
            className="font-kanji absolute text-lg text-gold/80"
            style={{
              transform: `rotate(${i * 30}deg) translateY(-27vmin)`,
            }}
          >
            {["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"][i]}
          </span>
        ))}
        <span className="font-kanji text-[8vmin] text-vermillion-bright">契</span>
      </motion.div>
    </div>
  );
}

function TransformFX() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <motion.div
        className="absolute inset-0 bg-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.5, 0] }}
        transition={{ duration: 0.5 }}
      />
      {[...Array(14)].map((_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 h-24 w-24 rounded-full bg-white/40 blur-xl"
            initial={{ x: 0, y: 0, opacity: 0.6, scale: 0.3 }}
            animate={{
              x: Math.cos(a) * 240,
              y: Math.sin(a) * 240,
              opacity: 0,
              scale: 1.6,
            }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
}
