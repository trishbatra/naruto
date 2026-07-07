"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { playJutsu } from "../rasengan/sound";
import { KIND_DEFAULTS, type JutsuKind } from "./fx/classify";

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

/**
 * A full-screen jutsu cast. Mounts, plays sound + screen-shake, runs its
 * archetype's cinematic, then calls `onDone` after ~1.3s so the parent can
 * unmount. `kanji`/`label` default to the archetype's but can be overridden
 * with the specific technique's name.
 */
export default function JutsuFX({
  kind,
  kanji,
  label,
  onDone,
}: {
  kind: JutsuKind;
  kanji?: string;
  label?: string;
  onDone: () => void;
}) {
  useEffect(() => {
    playJutsu(kind);
    shakeScreen();
    const t = window.setTimeout(onDone, 1350);
    return () => window.clearTimeout(t);
  }, [kind, onDone]);

  const d = KIND_DEFAULTS[kind];
  const glow = kind === "amaterasu" ? "rgba(194,42,34,0.7)" : `${d.color}b3`;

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
          <p
            className="font-display text-[15vw] font-bold leading-none tracking-tight text-white sm:text-[10rem]"
            style={{ textShadow: `0 0 30px ${glow}` }}
          >
            {kanji ?? d.kanji}
          </p>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.6em] text-white/80 sm:text-sm">
            {label ?? d.label}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function Effect({ kind }: { kind: JutsuKind }) {
  switch (kind) {
    case "fire":
      return <FireFX />;
    case "amaterasu":
      return <FireFX black />;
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
    case "water":
      return <WaterFX />;
    case "wind":
      return <WindFX />;
    case "earth":
      return <EarthFX />;
    case "sand":
      return <SandFX />;
    case "shadow":
      return <ShadowFX />;
    case "genjutsu":
      return <GenjutsuFX />;
    case "susanoo":
      return <SusanooFX />;
    case "taijutsu":
      return <TaijutsuFX />;
    case "kamui":
      return <KamuiFX />;
  }
}

/* ---------- individual effects ---------- */

function FireFX({ black = false }: { black?: boolean }) {
  // Amaterasu = the same roaring fireball choreography, inverted to black
  // flames with a searing crimson rim and a light-swallowing wash.
  const wash = black
    ? "radial-gradient(circle at 50% 52%, rgba(30,8,10,0.85), rgba(60,10,12,0.4) 45%, transparent 72%)"
    : "radial-gradient(circle at 50% 52%, rgba(255,150,60,0.55), rgba(200,60,20,0.15) 45%, transparent 72%)";
  const gid = black ? "fx-amag" : "fx-fireg";
  const fid = black ? "fx-ama-turb" : "fx-fire-turb";
  return (
    <>
      {/* searing screen wash */}
      <motion.div
        className="absolute inset-0"
        style={{ background: wash }}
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
          style={{
            filter: black
              ? "drop-shadow(0 0 60px rgba(194,42,34,0.9))"
              : "drop-shadow(0 0 60px rgba(255,120,40,0.9))",
          }}
        >
          <defs>
            <filter id={fid} x="-40%" y="-40%" width="180%" height="180%">
              <feTurbulence type="fractalNoise" baseFrequency="0.012 0.028" numOctaves="4" seed="7" result="t">
                <animate attributeName="seed" values="1;14;1" dur="1.1s" repeatCount="indefinite" />
              </feTurbulence>
              <feDisplacementMap in="SourceGraphic" in2="t" scale="42" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            {black ? (
              <radialGradient id={gid} cx="50%" cy="52%" r="52%">
                <stop offset="0%" stopColor="#26060a" />
                <stop offset="40%" stopColor="#0c0c12" />
                <stop offset="72%" stopColor="#5a1210" />
                <stop offset="88%" stopColor="#c22a22" />
                <stop offset="100%" stopColor="rgba(194,42,34,0)" />
              </radialGradient>
            ) : (
              <radialGradient id={gid} cx="50%" cy="52%" r="52%">
                <stop offset="0%" stopColor="#fffaf0" />
                <stop offset="28%" stopColor="#ffd24a" />
                <stop offset="55%" stopColor="#ff852a" />
                <stop offset="80%" stopColor="#d8371c" />
                <stop offset="100%" stopColor="rgba(120,20,10,0)" />
              </radialGradient>
            )}
          </defs>
          <g filter={`url(#${fid})`}>
            <circle cx="150" cy="155" r="118" fill={`url(#${gid})`} />
            <path d="M150 18 C176 110 252 120 206 200 C252 252 190 300 150 300 C110 300 48 252 94 200 C48 120 124 110 150 18 Z" fill={`url(#${gid})`} />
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
            style={{
              width: s,
              height: s,
              background: black ? (i % 3 ? "#c22a22" : "#3a0c0e") : i % 3 ? "#ffb14a" : "#ffe28a",
              boxShadow: black ? "0 0 8px #c22a22" : "0 0 8px #ff8a2a",
            }}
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
          className={`absolute left-1/2 top-1/2 rounded-full blur-2xl ${black ? "bg-black/60" : "bg-neutral-700/40"}`}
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

function WaterFX() {
  return (
    <>
      {/* deep blue wash */}
      <motion.div
        className="absolute inset-0"
        style={{ background: "radial-gradient(circle at 50% 60%, rgba(63,160,216,0.5), rgba(20,60,110,0.2) 50%, transparent 75%)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.9, 0.4, 0] }}
        transition={{ duration: 1.25, times: [0, 0.2, 0.6, 1] }}
      />
      {/* the great wave — a serpentine dragon of water surging across */}
      <motion.svg
        viewBox="0 0 900 400"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[70vh] w-full"
        initial={{ x: "-100%", opacity: 0.9 }}
        animate={{ x: ["-100%", "8%", "110%"], opacity: [0.9, 1, 0] }}
        transition={{ duration: 1.25, ease: [0.4, 0, 0.6, 1], times: [0, 0.55, 1] }}
        style={{ filter: "drop-shadow(0 0 40px rgba(63,160,216,0.8))" }}
      >
        <defs>
          <linearGradient id="fx-waterg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d8f2ff" />
            <stop offset="30%" stopColor="#5fb8e8" />
            <stop offset="100%" stopColor="#1a5a94" />
          </linearGradient>
        </defs>
        <path
          d="M0 400 L0 240 C80 200 120 120 200 140 C160 180 170 210 220 220 C300 230 360 90 470 110 C420 150 430 185 480 195 C580 214 650 60 760 90 C720 130 730 165 780 180 C830 194 870 180 900 160 L900 400 Z"
          fill="url(#fx-waterg)"
          opacity="0.92"
        />
        <path
          d="M0 400 L0 300 C140 270 260 300 400 280 C560 258 700 290 900 260 L900 400 Z"
          fill="#2a76b8"
          opacity="0.8"
        />
      </motion.svg>
      {/* spray droplets */}
      {[...Array(22)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${prand(i) * 100}%`,
            bottom: "18%",
            width: 4 + prand(i + 9) * 5,
            height: 4 + prand(i + 9) * 5,
            background: i % 2 ? "#bfe8ff" : "#5fb8e8",
            boxShadow: "0 0 8px #5fb8e8",
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: -(120 + prand(i + 4) * 260), opacity: [0, 1, 0] }}
          transition={{ duration: 0.8 + prand(i) * 0.4, delay: 0.25 + prand(i + 2) * 0.35, ease: "easeOut" }}
        />
      ))}
    </>
  );
}

function WindFX() {
  return (
    <>
      <motion.div
        className="absolute inset-0"
        style={{ background: "radial-gradient(circle at 50% 50%, rgba(143,232,200,0.28), transparent 65%)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.8, 0] }}
        transition={{ duration: 1.1 }}
      />
      {/* razor crescents slicing across the screen */}
      {[...Array(5)].map((_, i) => {
        const top = 12 + i * 16 + prand(i) * 6;
        return (
          <motion.svg
            key={i}
            viewBox="0 0 120 40"
            className="absolute h-[10vh] w-auto"
            style={{ top: `${top}%`, filter: "drop-shadow(0 0 12px rgba(143,232,200,0.9))" }}
            initial={{ left: "-20%", opacity: 0, rotate: -6 + prand(i) * 12 }}
            animate={{ left: "115%", opacity: [0, 1, 1, 0] }}
            transition={{ duration: 0.55 + prand(i) * 0.2, delay: i * 0.09, ease: [0.3, 0, 0.7, 1] }}
          >
            <path d="M0 20 C30 4 90 4 120 18 C88 14 34 16 0 20 Z" fill="#d8fff0" />
            <path d="M0 22 C30 34 90 34 120 22 C88 28 34 27 0 22 Z" fill="#8fe8c8" opacity="0.8" />
          </motion.svg>
        );
      })}
      {/* streaking speed lines */}
      {[...Array(14)].map((_, i) => (
        <motion.span
          key={`l${i}`}
          className="absolute h-px"
          style={{ top: `${prand(i) * 100}%`, width: 90 + prand(i + 5) * 160, background: "rgba(220,255,244,0.75)" }}
          initial={{ left: "-15%", opacity: 0 }}
          animate={{ left: "110%", opacity: [0, 0.9, 0] }}
          transition={{ duration: 0.4 + prand(i) * 0.25, delay: prand(i + 8) * 0.5, ease: "linear" }}
        />
      ))}
    </>
  );
}

function EarthFX() {
  const spikes = [
    { x: 8, w: 16, h: 46, d: 0 },
    { x: 26, w: 20, h: 66, d: 0.08 },
    { x: 46, w: 24, h: 82, d: 0.16 },
    { x: 68, w: 18, h: 60, d: 0.06 },
    { x: 84, w: 14, h: 42, d: 0.12 },
  ];
  return (
    <>
      <motion.div
        className="absolute inset-0"
        style={{ background: "radial-gradient(circle at 50% 90%, rgba(176,131,80,0.42), transparent 62%)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.9, 0.4, 0] }}
        transition={{ duration: 1.25 }}
      />
      {/* rock spears erupting from the ground */}
      {spikes.map((s, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 60 200"
          className="absolute bottom-0"
          style={{ left: `${s.x}%`, width: `${s.w}vmin`, filter: "drop-shadow(0 0 18px rgba(176,131,80,0.7))" }}
          initial={{ y: "105%", opacity: 1 }}
          animate={{ y: ["105%", "8%", "4%", "30%"], opacity: [1, 1, 1, 0] }}
          transition={{ duration: 1.2, delay: s.d, times: [0, 0.3, 0.75, 1], ease: "easeOut" }}
        >
          <polygon points="30,0 52,200 8,200" fill="#8a6540" />
          <polygon points="30,0 40,200 22,200" fill="#c89a68" />
          <polygon points="30,0 34,110 26,116" fill="#e8d2b0" opacity="0.7" />
        </motion.svg>
      ))}
      {/* dust + rubble */}
      {[...Array(18)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute bottom-0 rounded-sm"
          style={{
            left: `${prand(i) * 100}%`,
            width: 5 + prand(i + 6) * 8,
            height: 5 + prand(i + 6) * 8,
            background: i % 2 ? "#8a6540" : "#5c452e",
          }}
          initial={{ y: 0, opacity: 0, rotate: 0 }}
          animate={{ y: -(100 + prand(i + 2) * 220), opacity: [0, 1, 0], rotate: 180 + prand(i) * 240 }}
          transition={{ duration: 0.9 + prand(i) * 0.4, delay: prand(i + 4) * 0.25, ease: "easeOut" }}
        />
      ))}
    </>
  );
}

function SandFX() {
  return (
    <>
      <motion.div
        className="absolute inset-0"
        style={{ background: "radial-gradient(circle at 50% 55%, rgba(215,161,63,0.38), rgba(150,110,50,0.15) 55%, transparent 78%)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.95, 0.5, 0] }}
        transition={{ duration: 1.3 }}
      />
      {/* the coffin — sand spiralling inward and crushing shut */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        initial={{ rotate: 0, scale: 1.4, opacity: 0 }}
        animate={{ rotate: 200, scale: [1.4, 0.9, 0.55], opacity: [0, 1, 0.9] }}
        transition={{ duration: 1.15, ease: "easeIn", times: [0, 0.55, 1] }}
      >
        <div className="relative h-[60vmin] w-[60vmin]">
          {[...Array(26)].map((_, i) => {
            const a = (i / 26) * Math.PI * 2;
            const r = 26 + (i % 5) * 8;
            const s = 6 + (i % 4) * 7;
            return (
              <span
                key={i}
                className="absolute rounded-full"
                style={{
                  left: `${50 + Math.cos(a) * r * 0.9}%`,
                  top: `${50 + Math.sin(a) * r * 0.9}%`,
                  width: `${s}%`,
                  height: `${s}%`,
                  background: i % 3 ? "#d7a13f" : "#a8762c",
                  filter: "blur(1px)",
                  boxShadow: "0 0 12px rgba(215,161,63,0.6)",
                }}
              />
            );
          })}
        </div>
      </motion.div>
      {/* final crush flash */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(242,223,168,0.95), rgba(215,161,63,0.4) 55%, transparent 75%)" }}
        initial={{ opacity: 0, scale: 0.2 }}
        animate={{ opacity: [0, 0, 1, 0], scale: [0.2, 0.2, 1.6, 2.2] }}
        transition={{ duration: 1.3, times: [0, 0.62, 0.78, 1] }}
      />
    </>
  );
}

function ShadowFX() {
  return (
    <>
      {/* the light drains from the room */}
      <motion.div
        className="absolute inset-0 bg-black"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.66, 0.5, 0] }}
        transition={{ duration: 1.3, times: [0, 0.3, 0.7, 1] }}
      />
      {/* tendrils racing along the ground from both edges */}
      <svg className="absolute inset-x-0 bottom-0 h-[55vh] w-full" viewBox="0 0 1000 400" preserveAspectRatio="none">
        {[...Array(7)].map((_, i) => {
          const y0 = 400;
          const x0 = i < 4 ? 0 : 1000;
          const xm = 380 + prand(i) * 240;
          const path = `M ${x0} ${y0} C ${x0 + (xm - x0) * 0.3} ${y0 - 60 - prand(i) * 80}, ${xm - 80} ${260 - prand(i + 3) * 120}, ${xm} ${140 + prand(i + 1) * 60}`;
          return (
            <motion.path
              key={i}
              d={path}
              fill="none"
              stroke={i % 2 ? "#2a2438" : "#5a4a8a"}
              strokeWidth={12 - i}
              strokeLinecap="round"
              style={{ filter: "drop-shadow(0 0 10px rgba(90,74,138,0.8))" }}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 0.9, delay: i * 0.06, times: [0, 0.5, 0.8, 1] }}
            />
          );
        })}
      </svg>
      {/* caught! — a bind flash at centre */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ width: "34vmin", height: "34vmin", background: "radial-gradient(circle, rgba(154,134,208,0.55), transparent 68%)" }}
        initial={{ opacity: 0, scale: 0.3 }}
        animate={{ opacity: [0, 0, 1, 0], scale: [0.3, 0.3, 1.15, 1.4] }}
        transition={{ duration: 1.3, times: [0, 0.55, 0.75, 1] }}
      />
    </>
  );
}

function GenjutsuFX() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      {/* the world turns red */}
      <motion.div
        className="absolute inset-0"
        style={{ background: "radial-gradient(circle at 50% 50%, rgba(194,42,34,0.5), rgba(40,4,8,0.75) 80%)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.95, 0.85, 0] }}
        transition={{ duration: 1.3, times: [0, 0.25, 0.7, 1] }}
      />
      {/* a colossal Sharingan spinning into focus */}
      <motion.svg
        viewBox="0 0 200 200"
        className="h-[70vmin] w-[70vmin]"
        initial={{ scale: 2.2, rotate: -160, opacity: 0 }}
        animate={{ scale: [2.2, 1, 0.94], rotate: [-160, 0, 40], opacity: [0, 1, 0] }}
        transition={{ duration: 1.25, ease: "easeOut", times: [0, 0.55, 1] }}
        style={{ filter: "drop-shadow(0 0 50px rgba(194,42,34,0.9))" }}
      >
        <circle cx="100" cy="100" r="92" fill="#c22a22" />
        <circle cx="100" cy="100" r="92" fill="none" stroke="#12060a" strokeWidth="6" />
        <circle cx="100" cy="100" r="58" fill="none" stroke="#12060a" strokeWidth="2.5" opacity="0.8" />
        <circle cx="100" cy="100" r="20" fill="#12060a" />
        {[0, 120, 240].map((a) => (
          <path
            key={a}
            d="M100 32 a17 17 0 0 1 17 17 a24 24 0 0 0 -17 -6 a18 18 0 0 1 0 -11 Z"
            fill="#12060a"
            transform={`rotate(${a} 100 100)`}
          />
        ))}
        <circle cx="82" cy="74" r="10" fill="#ff8f88" opacity="0.3" />
      </motion.svg>
      {/* reality splinters */}
      {[...Array(8)].map((_, i) => {
        const a = (i / 8) * Math.PI * 2 + 0.35;
        return (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 origin-left"
            style={{
              width: "58vmax",
              height: 1.5,
              background: "linear-gradient(90deg, rgba(255,143,136,0.9), transparent)",
              rotate: `${(a * 180) / Math.PI}deg`,
            }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: [0, 0.9, 0] }}
            transition={{ duration: 0.7, delay: 0.45 + i * 0.03 }}
          />
        );
      })}
    </div>
  );
}

function SusanooFX() {
  return (
    <div className="absolute inset-0">
      <motion.div
        className="absolute inset-0"
        style={{ background: "radial-gradient(circle at 50% 80%, rgba(125,95,184,0.5), rgba(30,20,50,0.4) 55%, transparent 80%)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.6, 0] }}
        transition={{ duration: 1.3 }}
      />
      {/* the colossus rises from below, wreathed in chakra flame */}
      <motion.svg
        viewBox="0 0 40 44"
        className="absolute bottom-0 left-1/2 h-[95vh] w-auto -translate-x-1/2"
        initial={{ y: "70%", opacity: 0 }}
        animate={{ y: ["70%", "6%", "2%"], opacity: [0, 0.95, 0] }}
        transition={{ duration: 1.3, times: [0, 0.5, 1], ease: "easeOut" }}
        style={{ filter: "drop-shadow(0 0 70px rgba(125,95,184,0.9))" }}
      >
        <path d="M20 1 C30 6 34 14 33 26 C36 32 34 40 30 43 L27 36 L25 43 L20 38 L15 43 L13 36 L10 43 C6 40 4 32 7 26 C6 14 10 6 20 1 Z" fill="#7d5fb8" opacity="0.75" />
        <path d="M20 6 C27 10 29 16 28 24 C30 29 28 35 26 37 L20 32 L14 37 C12 35 10 29 12 24 C11 16 13 10 20 6 Z" fill="#c8b2f2" opacity="0.5" />
        <circle cx="16" cy="15" r="1.4" fill="#fff" />
        <circle cx="24" cy="15" r="1.4" fill="#fff" />
        <path d="M13 22 h14 M12.5 26 h15 M13 30 h14" stroke="#c8b2f2" strokeWidth="0.9" opacity="0.85" />
      </motion.svg>
      {/* chakra flames licking around it */}
      {[...Array(12)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute bottom-0 rounded-full"
          style={{
            left: `${18 + prand(i) * 64}%`,
            width: 26 + prand(i + 3) * 40,
            height: 60 + prand(i + 5) * 90,
            background: "radial-gradient(ellipse at 50% 90%, rgba(125,95,184,0.75), transparent 72%)",
            filter: "blur(5px)",
          }}
          initial={{ y: 60, opacity: 0, scaleY: 0.5 }}
          animate={{ y: -(60 + prand(i + 1) * 160), opacity: [0, 0.9, 0], scaleY: 1.4 }}
          transition={{ duration: 1 + prand(i) * 0.35, delay: prand(i + 7) * 0.3, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

function TaijutsuFX() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      {/* converging speed lines */}
      {[...Array(16)].map((_, i) => {
        const a = (i / 16) * Math.PI * 2 + prand(i) * 0.2;
        return (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 origin-left"
            style={{
              width: "60vmax",
              height: 2 + (i % 3),
              background: "linear-gradient(90deg, transparent 30%, rgba(255,242,204,0.9))",
              rotate: `${(a * 180) / Math.PI}deg`,
            }}
            initial={{ scaleX: 1.2, opacity: 0 }}
            animate={{ scaleX: [1.2, 0.25], opacity: [0, 1, 0] }}
            transition={{ duration: 0.5, delay: i * 0.015, ease: "easeIn" }}
          />
        );
      })}
      {/* triple impact bursts — a flurry of blows */}
      {[
        { x: -14, y: -8, d: 0.32 },
        { x: 12, y: 6, d: 0.5 },
        { x: 0, y: -2, d: 0.68 },
      ].map((hit, k) => (
        <motion.svg
          key={k}
          viewBox="0 0 100 100"
          className="absolute h-[38vmin] w-[38vmin]"
          style={{ marginLeft: `${hit.x}vmin`, marginTop: `${hit.y}vmin`, filter: "drop-shadow(0 0 24px rgba(255,194,74,0.9))" }}
          initial={{ scale: 0.2, opacity: 0, rotate: k * 22 }}
          animate={{ scale: [0.2, 1.1, 1.4], opacity: [0, 1, 0] }}
          transition={{ duration: 0.34, delay: hit.d, ease: "easeOut" }}
        >
          {[...Array(10)].map((_, i) => (
            <polygon key={i} points="50,50 46,34 50,6 54,34" fill={i % 2 ? "#ffc24a" : "#fff2cc"} transform={`rotate(${i * 36} 50 50)`} />
          ))}
          <circle cx="50" cy="50" r="12" fill="#fff2cc" />
        </motion.svg>
      ))}
    </div>
  );
}

function KamuiFX() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <motion.div
        className="absolute inset-0 bg-[#0a0812]"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.75, 0.6, 0] }}
        transition={{ duration: 1.3, times: [0, 0.35, 0.7, 1] }}
      />
      {/* space folds into the vortex */}
      <motion.div
        className="rounded-full"
        style={{
          width: "80vmin",
          height: "80vmin",
          background:
            "conic-gradient(from 0deg, #0a0812 0 12%, #8a6ad0 16%, #0a0812 26% 44%, #6a4ab8cc 50%, #0a0812 60% 78%, #e0d2ff 84%, #0a0812 92%)",
          boxShadow: "0 0 90px 20px rgba(138,106,208,0.55), inset 0 0 80px #000",
        }}
        initial={{ scale: 0.1, rotate: 0, opacity: 0 }}
        animate={{ scale: [0.1, 1.05, 0.02], rotate: [0, -420, -900], opacity: [0, 1, 0] }}
        transition={{ duration: 1.3, times: [0, 0.55, 1], ease: [0.5, 0, 0.6, 1] }}
      />
      {/* debris streaks spiralling inward */}
      {[...Array(12)].map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const r = 34 + prand(i) * 16;
        return (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 rounded-full"
            style={{ width: 5, height: 5, background: i % 2 ? "#e0d2ff" : "#8a6ad0", boxShadow: "0 0 8px #8a6ad0" }}
            initial={{ x: Math.cos(a) * r + "vmin", y: Math.sin(a) * r + "vmin", opacity: 0 }}
            animate={{ x: "0vmin", y: "0vmin", opacity: [0, 1, 0] }}
            transition={{ duration: 0.8, delay: 0.15 + prand(i) * 0.4, ease: "easeIn" }}
          />
        );
      })}
    </div>
  );
}
