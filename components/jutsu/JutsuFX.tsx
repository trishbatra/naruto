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
      {/* searing screen wash */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 52%, rgba(255,150,60,0.55), rgba(200,60,20,0.15) 45%, transparent 72%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.9, 0.5, 0] }}
        transition={{ duration: 1.2, times: [0, 0.15, 0.5, 1] }}
      />
      {/* the roaring fireball — turbulence-displaced flame that swells outward */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        initial={{ scale: 0.15, opacity: 0.9 }}
        animate={{ scale: [0.15, 1.15, 1.55], opacity: [0.9, 1, 0] }}
        transition={{ duration: 1.15, ease: "easeOut", times: [0, 0.55, 1] }}
      >
        <svg
          viewBox="0 0 300 300"
          className="h-[72vmin] w-[72vmin]"
          style={{ filter: "drop-shadow(0 0 60px rgba(255,120,40,0.9))" }}
        >
          <defs>
            <filter id="fx-fire-turb" x="-40%" y="-40%" width="180%" height="180%">
              <feTurbulence type="fractalNoise" baseFrequency="0.012 0.028" numOctaves="4" seed="7" result="t">
                <animate attributeName="seed" values="1;14;1" dur="1.1s" repeatCount="indefinite" />
              </feTurbulence>
              <feDisplacementMap in="SourceGraphic" in2="t" scale="42" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <radialGradient id="fx-fireg" cx="50%" cy="52%" r="52%">
              <stop offset="0%" stopColor="#fffaf0" />
              <stop offset="28%" stopColor="#ffd24a" />
              <stop offset="55%" stopColor="#ff852a" />
              <stop offset="80%" stopColor="#d8371c" />
              <stop offset="100%" stopColor="rgba(120,20,10,0)" />
            </radialGradient>
          </defs>
          <g filter="url(#fx-fire-turb)">
            <circle cx="150" cy="155" r="118" fill="url(#fx-fireg)" />
            <path d="M150 18 C176 110 252 120 206 200 C252 252 190 300 150 300 C110 300 48 252 94 200 C48 120 124 110 150 18 Z" fill="url(#fx-fireg)" />
          </g>
        </svg>
      </motion.div>
      {/* embers flung out */}
      {[...Array(26)].map((_, i) => {
        const a = (i / 26) * Math.PI * 2 + prand(i) * 0.4;
        const s = 3 + prand(i) * 4;
        return (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 rounded-full"
            style={{ width: s, height: s, background: i % 3 ? "#ffb14a" : "#ffe28a", boxShadow: "0 0 8px #ff8a2a" }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{
              x: Math.cos(a) * (window.innerWidth * 0.5),
              y: Math.sin(a) * (window.innerHeight * 0.5) - 50,
              opacity: 0,
              scale: 0.2,
            }}
            transition={{ duration: 0.9 + prand(i) * 0.5, ease: "easeOut" }}
          />
        );
      })}
      {/* smoke curling up afterward */}
      {[...Array(6)].map((_, i) => (
        <motion.span
          key={`sm${i}`}
          className="absolute left-1/2 top-1/2 rounded-full bg-neutral-700/40 blur-2xl"
          style={{ width: 130, height: 130 }}
          initial={{ x: (prand(i) * 2 - 1) * 130, y: 0, opacity: 0, scale: 0.5 }}
          animate={{ y: -window.innerHeight * 0.35, opacity: [0, 0.5, 0], scale: 1.9 }}
          transition={{ duration: 1.3, delay: 0.5 + prand(i) * 0.2, ease: "easeOut" }}
        />
      ))}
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
            className="font-kanji absolute text-xs text-gold/80"
            style={{
              transform: `rotate(${i * 30}deg) translateY(-27vmin)`,
            }}
          >
            {["RAT","OX","TGR","RBT","DRG","SNK","HRS","RAM","MNK","BRD","DOG","BOR"][i]}
          </span>
        ))}
        <span className="font-kanji text-[4vmin] text-vermillion-bright">PACT</span>
      </motion.div>
    </div>
  );
}

function TransformFX() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      {/* the puff-flash */}
      <motion.div
        className="absolute inset-0 bg-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.65, 0] }}
        transition={{ duration: 0.4, times: [0, 0.2, 1] }}
      />
      {/* central turbulence smoke burst */}
      <motion.div
        initial={{ scale: 0.3, opacity: 0.95 }}
        animate={{ scale: [0.3, 1.4, 1.9], opacity: [0.95, 0.8, 0] }}
        transition={{ duration: 1.15, ease: "easeOut", times: [0, 0.4, 1] }}
      >
        <svg viewBox="0 0 300 300" className="h-[64vmin] w-[64vmin]">
          <defs>
            <filter id="fx-smoke-turb" x="-30%" y="-30%" width="160%" height="160%">
              <feTurbulence type="fractalNoise" baseFrequency="0.02 0.025" numOctaves="3" seed="5" result="t">
                <animate attributeName="baseFrequency" values="0.02 0.025;0.032 0.04;0.02 0.025" dur="1.1s" repeatCount="indefinite" />
              </feTurbulence>
              <feDisplacementMap in="SourceGraphic" in2="t" scale="34" />
            </filter>
            <radialGradient id="fx-smokeg" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(244,244,250,0.92)" />
              <stop offset="62%" stopColor="rgba(212,212,224,0.4)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <circle cx="150" cy="150" r="120" fill="url(#fx-smokeg)" filter="url(#fx-smoke-turb)" />
        </svg>
      </motion.div>
      {/* billowing clouds bursting outward */}
      {[...Array(14)].map((_, i) => {
        const a = (i / 14) * Math.PI * 2 + prand(i) * 0.6;
        const dist = 120 + prand(i + 3) * 190;
        const s = 120 + prand(i) * 80;
        return (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 rounded-full"
            style={{
              width: s,
              height: s,
              background:
                "radial-gradient(circle, rgba(240,240,246,0.9), rgba(210,210,222,0.3) 60%, transparent 76%)",
              filter: "blur(6px)",
            }}
            initial={{ x: 0, y: 0, scale: 0.3, opacity: 0 }}
            animate={{ x: Math.cos(a) * dist, y: Math.sin(a) * dist, scale: [0.3, 1.3, 1.6], opacity: [0, 0.85, 0] }}
            transition={{ duration: 1.15, ease: "easeOut", times: [0, 0.4, 1] }}
          />
        );
      })}
    </div>
  );
}
