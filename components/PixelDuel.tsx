"use client";

import { useState } from "react";
import PixelNinja from "./pixel/PixelNinja";
import PixelStyles from "./pixel/PixelStyles";
import DuelPicker from "./pixel/DuelPicker";
import { Fighter, fighterFromMeta } from "./pixel/fighters";
import { ROSTER } from "./pixel/roster";

// deterministic scatter for spark directions (render must stay pure)
function prand(n: number) {
  const x = Math.sin(n * 91.7 + 47.3) * 43758.5453;
  return x - Math.floor(x);
}

const byId = (id: string) => ROSTER.find((c) => c.id === id)!;
const DEFAULT_LEFT = fighterFromMeta(byId("naruto"));
const DEFAULT_RIGHT = fighterFromMeta(byId("sasuke"));

/** A left-hand chakra orb (rasengan-style) tinted to the fighter's accent. */
function ChakraOrb({ color }: { color: string }) {
  return (
    <div
      className="h-10 w-10 rounded-full"
      style={{
        background: `radial-gradient(circle at 35% 35%, #fff, ${color} 45%, ${color}00 72%)`,
        boxShadow: `0 0 16px 5px ${color}aa`,
        animation: "duel-flick 0.12s steps(2, end) infinite",
      }}
    />
  );
}

/** A chakra bolt (chidori/lightning-style) tinted to the fighter's accent. */
function ChakraBolt({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-11 w-11">
      <path d="M13 1 L8 11 L12 11 L7 23 L17 9 L12.5 9 L17 1 Z" fill={color} />
      <path
        d="M4 8 L7 10 M20 14 L16 13 M5 18 L9 16"
        stroke={color}
        strokeWidth="1.2"
        opacity="0.7"
      />
    </svg>
  );
}

/** A small fireball (katon-style) tinted to the fighter's accent. */
function ChakraFlame({ color }: { color: string }) {
  return (
    <div
      className="h-12 w-12 rounded-full"
      style={{
        background: `radial-gradient(circle at 50% 62%, #fff3c0, ${color} 45%, rgba(120,30,10,0.5) 72%, transparent 82%)`,
        boxShadow: `0 0 16px 5px ${color}aa`,
        animation: "duel-flick 0.12s steps(2, end) infinite",
      }}
    />
  );
}

type FxKind = "orb" | "bolt" | "flame";

/**
 * Resolve a fighter's hand effect from THEIR signature jutsu — so the animation
 * follows the character, not the side. Naruto throws a spiralling orb wherever
 * he stands; Sasuke's hand crackles with lightning; a fire user hurls flame.
 */
function effectFor(f: Fighter): { kind: FxKind; color: string } {
  const all = f.jutsuList.join(" ").toLowerCase();
  if (/rasengan|spiral|螺旋|tailed beast ball|bijudama|wind scythe/.test(all))
    return { kind: "orb", color: "#7fc4ff" };
  if (/chidori|lightning|raikiri|thunder|kirin|electric|千鳥|lariat|purple electricity/.test(all))
    return { kind: "bolt", color: "#9fd0ff" };
  if (/fire|flame|fireball|katon|amaterasu|phoenix|blaze|火|lava|scorch|ember/.test(all))
    return { kind: "flame", color: "#ff8a3c" };
  // fall back to a chakra orb in the character's own accent colour
  return { kind: "orb", color: f.accent };
}

function FighterFX({ kind, color }: { kind: FxKind; color: string }) {
  if (kind === "bolt") return <ChakraBolt color={color} />;
  if (kind === "flame") return <ChakraFlame color={color} />;
  return <ChakraOrb color={color} />;
}

/**
 * The hero scene: two pixel shinobi clash at the Valley of the End in a fast,
 * violent loop — coil, EXPLODE inward, collide (flash, spark spray, grind, hard
 * shake), fling apart, reset. Both fighters are swappable: tap either name to
 * pick any character (curated roster or the full 1,400+ API), and the clash
 * recolours to their village accents while cycling their signature jutsu.
 */
export default function PixelDuel() {
  const [left, setLeft] = useState<Fighter>(DEFAULT_LEFT);
  const [right, setRight] = useState<Fighter>(DEFAULT_RIGHT);
  const [round, setRound] = useState(0);
  const [picker, setPicker] = useState<"left" | "right" | null>(null);

  const nName = left.jutsuList[round % left.jutsuList.length];
  const sName = right.jutsuList[round % right.jutsuList.length];
  const lfx = effectFor(left);
  const rfx = effectFor(right);
  const burst: [string, string] = [lfx.color, rfx.color];

  // advance to the next jutsu each time the loop restarts (fighters apart)
  const onLoop = (e: React.AnimationEvent) => {
    if (e.animationName !== "duel-shake") return;
    setRound((n) => n + 1);
  };

  return (
    <div className="duel-stage relative h-[380px] w-full select-none sm:h-[460px]">
      <PixelStyles />
      <style>{`
        .duel-n { --home: -150px; --hit: -30px; }
        .duel-s { --home: 150px; --hit: 30px; }
        @media (min-width: 640px) {
          .duel-n { --home: -205px; --hit: -32px; }
          .duel-s { --home: 205px; --hit: 32px; }
        }
        .duel-n { animation: duel-n 2.6s linear infinite; }
        .duel-s { animation: duel-s 2.6s linear infinite; }
        @keyframes duel-n {
          0%   { transform: translateX(var(--home)); }
          6%   { transform: translateX(calc(var(--home) - 16px)) rotate(-5deg);
                 animation-timing-function: cubic-bezier(.7,0,.85,.35); }
          23%  { transform: translateX(var(--hit)) rotate(8deg); }
          27%  { transform: translateX(calc(var(--hit) + 5px)) rotate(6deg);
                 animation-timing-function: steps(5, end); }
          40%  { transform: translateX(var(--hit)) rotate(7deg);
                 animation-timing-function: cubic-bezier(.15,.9,.25,1); }
          48%  { transform: translateX(calc(var(--home) + 24px)) rotate(-11deg); }
          60%  { transform: translateX(calc(var(--home) - 8px)) rotate(-2deg); }
          68%  { transform: translateX(var(--home)); }
          100% { transform: translateX(var(--home)); }
        }
        @keyframes duel-s {
          0%   { transform: translateX(var(--home)); }
          6%   { transform: translateX(calc(var(--home) + 16px)) rotate(5deg);
                 animation-timing-function: cubic-bezier(.7,0,.85,.35); }
          23%  { transform: translateX(var(--hit)) rotate(-8deg); }
          27%  { transform: translateX(calc(var(--hit) - 5px)) rotate(-6deg);
                 animation-timing-function: steps(5, end); }
          40%  { transform: translateX(var(--hit)) rotate(-7deg);
                 animation-timing-function: cubic-bezier(.15,.9,.25,1); }
          48%  { transform: translateX(calc(var(--home) - 24px)) rotate(11deg); }
          60%  { transform: translateX(calc(var(--home) + 8px)) rotate(2deg); }
          68%  { transform: translateX(var(--home)); }
          100% { transform: translateX(var(--home)); }
        }

        .duel-orb { animation: duel-orb 2.6s linear infinite; }
        @keyframes duel-orb {
          0%, 4% { opacity: 0; transform: scale(0.2); }
          10% { opacity: 1; transform: scale(1); }
          23% { opacity: 1; transform: scale(1.2); }
          46% { opacity: 0; transform: scale(0.5); }
          100% { opacity: 0; }
        }
        .duel-chidori { animation: duel-chidori 2.6s steps(2, end) infinite; }
        @keyframes duel-chidori {
          0%, 4% { opacity: 0; }
          10% { opacity: 1; } 14% { opacity: 0.35; } 18% { opacity: 1; }
          23% { opacity: 1; } 46% { opacity: 0; } 100% { opacity: 0; }
        }
        @keyframes duel-spin { to { transform: rotate(360deg); } }
        @keyframes duel-flick {
          0%, 100% { transform: scale(1); opacity: 0.95; }
          50% { transform: scale(1.12); opacity: 1; }
        }

        .duel-name { animation: duel-name 2.6s ease-out infinite; }
        @keyframes duel-name {
          0%, 17% { opacity: 0; transform: translateY(8px) scale(0.9); }
          24% { opacity: 1; transform: translateY(0) scale(1.05); }
          44% { opacity: 1; transform: translateY(0) scale(1); }
          52% { opacity: 0; }
          100% { opacity: 0; }
        }

        .duel-flash { animation: duel-flash 2.6s ease-out infinite; }
        @keyframes duel-flash {
          0%, 21% { opacity: 0; transform: scale(0.4); }
          24% { opacity: 0.85; transform: scale(1); }
          31% { opacity: 0; transform: scale(1.7); }
          100% { opacity: 0; }
        }
        .duel-clash { animation: duel-clash 2.6s ease-out infinite; }
        @keyframes duel-clash {
          0%, 21% { opacity: 0; transform: scale(0.15) rotate(0deg); }
          24% { opacity: 1; transform: scale(1.15) rotate(8deg); }
          30% { opacity: 0.95; transform: scale(1.5) rotate(-6deg); }
          40% { opacity: 1; transform: scale(1.3) rotate(10deg); }
          48% { opacity: 0; transform: scale(1.95) rotate(-4deg); }
          100% { opacity: 0; }
        }
        .duel-spark { animation: duel-spark 2.6s ease-out infinite; }
        @keyframes duel-spark {
          0%, 21% { opacity: 0; transform: translate(0,0) scale(1); }
          24% { opacity: 1; }
          40% { opacity: 0.8; }
          50% { opacity: 0; transform: translate(var(--sx), var(--sy)) scale(0.3); }
          100% { opacity: 0; }
        }
        .duel-shake { animation: duel-shake 2.6s linear infinite; }
        @keyframes duel-shake {
          0%, 21%, 50%, 100% { transform: translate(0, 0); }
          23% { transform: translate(-6px, 4px); }
          26% { transform: translate(7px, -4px); }
          29% { transform: translate(-5px, -3px); }
          32% { transform: translate(6px, 3px); }
          35% { transform: translate(-6px, 2px); }
          38% { transform: translate(5px, -3px); }
          42% { transform: translate(-4px, 3px); }
          46% { transform: translate(3px, -2px); }
        }
        @keyframes duel-water { from { background-position: 0 0; } to { background-position: 0 14px; } }
        @media (prefers-reduced-motion: reduce) {
          .duel-n, .duel-s, .duel-orb, .duel-chidori, .duel-flash,
          .duel-clash, .duel-spark, .duel-shake, .duel-name { animation: none !important; }
          .duel-orb, .duel-chidori { opacity: 0.9; }
          .duel-flash, .duel-clash, .duel-spark, .duel-name { opacity: 0; }
        }
      `}</style>

      {/* ---- location backdrop: the Valley of the End ---- */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* pale moon */}
        <div
          className="absolute left-[62%] top-4 h-24 w-24 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(240,230,200,0.42), rgba(240,230,200,0.12) 60%, transparent 72%)",
          }}
        />
        {/* waterfall pouring behind the fighters */}
        <div
          className="absolute left-1/2 top-14 h-[68%] w-14 -translate-x-1/2"
          style={{
            background:
              "repeating-linear-gradient(to bottom, rgba(184,214,238,0.16) 0 6px, rgba(140,180,215,0.05) 6px 12px)",
            filter: "blur(1px)",
            animation: "duel-water 0.45s linear infinite",
          }}
        />
        {/* cliff silhouettes + water */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 400 300"
          preserveAspectRatio="none"
          aria-hidden
        >
          <polygon points="0,300 0,80 55,115 92,70 120,135 150,300" fill="#0b0d15" />
          <polygon points="400,300 400,80 345,115 308,70 280,135 250,300" fill="#0b0d15" />
          <rect x="0" y="255" width="400" height="45" fill="#090b11" />
        </svg>
      </div>

      <div className="duel-shake absolute inset-0" onAnimationIteration={onLoop}>
        {/* ledge the rivals stand on */}
        <div className="absolute bottom-10 left-1/2 h-16 w-[125%] -translate-x-1/2 rounded-[100%] bg-[#0b0d14]" />
        <div className="absolute bottom-[4.6rem] left-1/2 h-px w-[86%] -translate-x-1/2 bg-gold-dim/25" />

        {/* jutsu name calls */}
        <span
          className="duel-name font-display absolute left-3 top-8 max-w-[42%] truncate text-base font-bold uppercase tracking-[0.15em] sm:text-lg"
          style={{ color: left.accent }}
        >
          {nName}
        </span>
        <span
          className="duel-name font-display absolute right-3 top-8 max-w-[42%] truncate text-right text-base font-bold uppercase tracking-[0.15em] sm:text-lg"
          style={{ color: right.accent }}
        >
          {sName}
        </span>

        {/* ---- left fighter ---- */}
        <div className="duel-n absolute bottom-16 left-1/2 -ml-[54px]">
          <div className="relative">
            <PixelNinja
              id={left.id}
              scale={9}
              anim={left.anim}
              active
              name={left.name}
              team={left.team}
              village={left.village}
              clan={left.clan}
            />
            <div className="duel-orb absolute -right-4 top-[52%]">
              <FighterFX kind={lfx.kind} color={lfx.color} />
            </div>
          </div>
        </div>

        {/* ---- right fighter ---- */}
        <div className="duel-s absolute bottom-16 left-1/2 -ml-[54px]">
          <div className="relative">
            <PixelNinja
              id={right.id}
              scale={9}
              anim={right.anim}
              active
              name={right.name}
              team={right.team}
              village={right.village}
              clan={right.clan}
            />
            <div className="duel-orb absolute -left-5 top-[50%]">
              <FighterFX kind={rfx.kind} color={rfx.color} />
            </div>
          </div>
        </div>

        {/* ---- collision at centre ---- */}
        <div className="pointer-events-none absolute bottom-28 left-1/2 -translate-x-1/2">
          <div
            className="duel-flash absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,247,230,0.95), rgba(255,214,150,0.4) 45%, transparent 70%)",
            }}
          />
          {[...Array(12)].map((_, i) => {
            const a = (i / 12) * Math.PI * 2 + prand(i) * 0.5;
            const dist = 70 + prand(i + 20) * 70;
            // round so server (Node) and client (V8) trig agree — no hydration drift
            const deg = ((a * 180) / Math.PI).toFixed(1);
            const sx = (Math.cos(a) * dist).toFixed(1);
            const sy = (Math.sin(a) * dist).toFixed(1);
            return (
              <span
                key={i}
                className="duel-spark absolute left-1/2 top-1/2 block h-[3px] w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  background: i % 2 ? burst[1] : burst[0],
                  transform: `rotate(${deg}deg)`,
                  ["--sx" as string]: `${sx}px`,
                  ["--sy" as string]: `${sy}px`,
                }}
              />
            );
          })}
          <div className="duel-clash h-28 w-28">
            <svg viewBox="0 0 100 100" className="h-full w-full">
              {[...Array(10)].map((_, i) => {
                const a = (i / 10) * 360;
                return (
                  <polygon
                    key={i}
                    points="50,50 46,36 50,12 54,36"
                    fill={i % 2 ? burst[1] : burst[0]}
                    transform={`rotate(${a} 50 50)`}
                  />
                );
              })}
              <circle cx="50" cy="50" r="12" fill="#fff7e6" />
              <circle cx="50" cy="50" r="19" fill="none" stroke="#ffd9a0" strokeWidth="2.5" />
            </svg>
          </div>
        </div>

        {/* name seals at the feet of each fighter — tap to swap the fighter */}
        <button
          onClick={() => setPicker("left")}
          className="group absolute bottom-2 left-3 flex items-center gap-1.5 rounded px-1 py-0.5 outline-none transition-colors hover:bg-white/5"
          aria-label={`Change left fighter (currently ${left.name})`}
        >
          <span
            className="h-1.5 w-1.5 shrink-0"
            style={{ backgroundColor: left.accent }}
          />
          <span className="max-w-[36vw] truncate text-[10px] font-semibold uppercase tracking-[0.15em] text-foreground/50 transition-colors group-hover:text-foreground sm:max-w-none">
            {left.name}
          </span>
          <span className="text-[8px] uppercase tracking-widest text-foreground/25 transition-colors group-hover:text-foreground/60">
            ▸
          </span>
        </button>
        <button
          onClick={() => setPicker("right")}
          className="group absolute bottom-2 right-3 flex items-center gap-1.5 rounded px-1 py-0.5 outline-none transition-colors hover:bg-white/5"
          aria-label={`Change right fighter (currently ${right.name})`}
        >
          <span className="text-[8px] uppercase tracking-widest text-foreground/25 transition-colors group-hover:text-foreground/60">
            ◂
          </span>
          <span className="max-w-[36vw] truncate text-[10px] font-semibold uppercase tracking-[0.15em] text-foreground/50 transition-colors group-hover:text-foreground sm:max-w-none">
            {right.name}
          </span>
          <span
            className="h-1.5 w-1.5 shrink-0"
            style={{ backgroundColor: right.accent }}
          />
        </button>
      </div>

      {picker && (
        <DuelPicker
          side={picker}
          currentId={picker === "left" ? left.id : right.id}
          onSelect={(f) => {
            setRound(0);
            if (picker === "left") setLeft(f);
            else setRight(f);
          }}
          onClose={() => setPicker(null)}
        />
      )}
    </div>
  );
}
