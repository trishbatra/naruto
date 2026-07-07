"use client";

import type { JutsuFxSpec, JutsuKind } from "./classify";

/**
 * Small, self-animating visual core for each jutsu archetype — the thing that
 * appears in a caster's hand and flies across a duel stage. Every renderer is
 * pure CSS/SVG, sized by `size` (px) and tinted by the spec's palette, so the
 * same component serves the hero clash, the duel game's projectiles and any
 * future card/stage use.
 */

/** Shared keyframes — mount once per page that renders JutsuVfx. */
export function JutsuVfxStyles() {
  return (
    <style>{`
      @keyframes jv-spin { to { transform: rotate(360deg); } }
      @keyframes jv-spin-rev { to { transform: rotate(-360deg); } }
      @keyframes jv-flick { 0%,100% { transform:scale(1); opacity:.95 } 50% { transform:scale(1.1); opacity:1 } }
      @keyframes jv-crackle { 0%,100% { opacity:1 } 20% { opacity:.3 } 45% { opacity:.9 } 65% { opacity:.4 } 85% { opacity:1 } }
      @keyframes jv-waver { 0%,100% { transform:scaleY(1) } 50% { transform:scaleY(1.14) translateY(-4%) } }
      @keyframes jv-grain { 0% { transform:rotate(0) scale(1) } 50% { transform:rotate(14deg) scale(1.08) } 100% { transform:rotate(360deg) scale(1) } }
      @keyframes jv-tendril { 0%,100% { transform:skewX(0) scaleY(1) } 50% { transform:skewX(-8deg) scaleY(1.12) } }
      @keyframes jv-pulse { 0%,100% { opacity:.55 } 50% { opacity:1 } }
      @media (prefers-reduced-motion: reduce) { .jv-anim { animation: none !important; } }
    `}</style>
  );
}

export default function JutsuVfx({ spec, size = 44 }: { spec: JutsuFxSpec; size?: number }) {
  const R = RENDERERS[spec.kind];
  return (
    <div style={{ width: size, height: size }} className="relative">
      <R color={spec.color} core={spec.core} />
    </div>
  );
}

type P = { color: string; core: string };

/* ---------- archetype renderers ---------- */

function Rasengan({ color, core }: P) {
  return (
    <>
      <div
        className="jv-anim absolute inset-0 rounded-full"
        style={{
          background: `conic-gradient(from 0deg, ${color}, ${core}, ${color}, ${core}dd, ${color})`,
          boxShadow: `0 0 14px 5px ${color}aa, inset 0 0 8px ${core}cc`,
          animation: "jv-spin 0.45s linear infinite",
        }}
      />
      <div
        className="jv-anim absolute inset-[18%] rounded-full"
        style={{
          background: `radial-gradient(circle at 40% 38%, ${core}, ${color}55 70%, transparent)`,
          animation: "jv-flick 0.24s steps(2,end) infinite",
        }}
      />
    </>
  );
}

function Lightning({ color, core }: P) {
  return (
    <svg viewBox="0 0 24 24" className="absolute inset-0 h-full w-full overflow-visible">
      <g className="jv-anim" style={{ animation: "jv-crackle 0.3s steps(2,end) infinite", filter: `drop-shadow(0 0 4px ${color})` }}>
        <path d="M13 1 L8 11 L12 11 L7 23 L17 9 L12.5 9 L17 1 Z" fill={color} />
        <path d="M13 1 L9.5 9.5 L12 10 L9 19" fill="none" stroke={core} strokeWidth="1" />
      </g>
      <path
        className="jv-anim"
        d="M3 7 L7 10 M21 15 L16 13 M4 18 L9 15 M20 5 L16 8"
        stroke={color}
        strokeWidth="1.1"
        opacity="0.75"
        style={{ animation: "jv-crackle 0.22s steps(2,end) infinite reverse" }}
      />
    </svg>
  );
}

function Fire({ color, core }: P) {
  return (
    <svg viewBox="0 0 40 44" className="jv-anim absolute inset-0 h-full w-full overflow-visible" style={{ animation: "jv-waver 0.32s ease-in-out infinite", filter: `drop-shadow(0 0 8px ${color})` }}>
      <path d="M20 1 C25 12 34 15 29 26 C34 33 26 43 20 43 C14 43 6 33 11 26 C6 15 15 12 20 1 Z" fill={color} />
      <path d="M20 12 C23 19 28 21 25 28 C28 33 23 39 20 39 C17 39 12 33 15 28 C12 21 17 19 20 12 Z" fill={core} />
    </svg>
  );
}

function Amaterasu({ color, core }: P) {
  return (
    <svg viewBox="0 0 40 44" className="jv-anim absolute inset-0 h-full w-full overflow-visible" style={{ animation: "jv-waver 0.4s ease-in-out infinite", filter: `drop-shadow(0 0 7px ${core})` }}>
      <path d="M20 1 C25 12 34 15 29 26 C34 33 26 43 20 43 C14 43 6 33 11 26 C6 15 15 12 20 1 Z" fill={core} />
      <path d="M20 5 C24 14 31 17 27 26 C31 32 25 40 20 40 C15 40 9 32 13 26 C9 17 16 14 20 5 Z" fill={color} />
      <path d="M20 16 C22 21 26 23 24 28 C26 32 23 36 20 36 C17 36 14 32 16 28 C14 23 18 21 20 16 Z" fill="#000" opacity="0.85" />
    </svg>
  );
}

function Water({ color, core }: P) {
  return (
    <>
      <div
        className="jv-anim absolute inset-0 rounded-full"
        style={{
          background: `conic-gradient(from 90deg, transparent 10%, ${color} 30%, ${core} 42%, ${color} 55%, transparent 75%)`,
          filter: `drop-shadow(0 0 6px ${color}aa)`,
          animation: "jv-spin 0.7s linear infinite",
        }}
      />
      <div
        className="jv-anim absolute inset-[22%] rounded-full"
        style={{
          background: `radial-gradient(circle at 40% 35%, ${core}ee, ${color}aa 60%, transparent 78%)`,
          animation: "jv-flick 0.5s ease-in-out infinite",
        }}
      />
    </>
  );
}

function Wind({ color, core }: P) {
  return (
    <svg viewBox="0 0 40 40" className="jv-anim absolute inset-0 h-full w-full overflow-visible" style={{ animation: "jv-spin 0.5s linear infinite", filter: `drop-shadow(0 0 6px ${color}aa)` }}>
      {[0, 90, 180, 270].map((a) => (
        <path key={a} d="M20 20 C26 12 34 10 39 13 C33 18 27 20 20 20 Z" fill={color} transform={`rotate(${a} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="5" fill={core} />
    </svg>
  );
}

function Earth({ color, core }: P) {
  return (
    <svg viewBox="0 0 40 40" className="jv-anim absolute inset-0 h-full w-full overflow-visible" style={{ animation: "jv-flick 0.5s steps(2,end) infinite", filter: `drop-shadow(0 0 5px ${color}88)` }}>
      <polygon points="20,2 27,16 20,13 13,16" fill={color} />
      <polygon points="6,32 13,12 19,32" fill={color} />
      <polygon points="21,32 27,10 34,32" fill={core} opacity="0.9" />
      <polygon points="12,36 20,22 30,36" fill={color} />
      <rect x="4" y="34" width="32" height="4" fill={color} opacity="0.7" />
    </svg>
  );
}

function Sand({ color, core }: P) {
  return (
    <div className="jv-anim absolute inset-0" style={{ animation: "jv-grain 1.1s linear infinite" }}>
      {[...Array(9)].map((_, i) => {
        const a = (i / 9) * Math.PI * 2;
        const r = 32 + (i % 3) * 9;
        return (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${50 + Math.cos(a) * r * 0.42}%`,
              top: `${50 + Math.sin(a) * r * 0.42}%`,
              width: `${14 + (i % 3) * 8}%`,
              height: `${14 + (i % 3) * 8}%`,
              background: i % 2 ? color : core,
              opacity: 0.85,
              filter: "blur(0.5px)",
              boxShadow: `0 0 6px ${color}88`,
            }}
          />
        );
      })}
    </div>
  );
}

function Shadow({ color, core }: P) {
  return (
    <svg viewBox="0 0 40 40" className="jv-anim absolute inset-0 h-full w-full overflow-visible" style={{ animation: "jv-tendril 0.6s ease-in-out infinite", filter: `drop-shadow(0 0 6px ${color}aa)` }}>
      <path d="M6 38 C10 26 6 18 14 10 C16 16 12 22 16 28 C18 20 16 12 24 4 C26 12 20 20 24 30 C28 22 28 16 34 12 C34 22 30 30 34 38 Z" fill="#14101f" stroke={color} strokeWidth="1.2" />
      <path d="M12 36 C14 28 12 20 18 14 M22 36 C24 28 22 18 28 12" stroke={core} strokeWidth="1" fill="none" opacity="0.7" />
    </svg>
  );
}

function Clone({ color, core }: P) {
  return (
    <svg viewBox="0 0 40 40" className="jv-anim absolute inset-0 h-full w-full overflow-visible" style={{ animation: "jv-flick 0.4s steps(2,end) infinite", filter: `drop-shadow(0 0 6px ${color}aa)` }}>
      {[-9, 0, 9].map((dx, i) => (
        <g key={i} transform={`translate(${dx} ${i === 1 ? 0 : 4})`} opacity={i === 1 ? 1 : 0.55}>
          <circle cx="20" cy="12" r="5" fill={i === 1 ? core : color} />
          <path d="M13 22 c0-4 3-6 7-6 s7 2 7 6 v8 h-14 z" fill={i === 1 ? core : color} />
        </g>
      ))}
    </svg>
  );
}

function Summon({ color, core }: P) {
  return (
    <svg viewBox="0 0 40 40" className="jv-anim absolute inset-0 h-full w-full overflow-visible" style={{ animation: "jv-spin 2.4s linear infinite", filter: `drop-shadow(0 0 6px ${color}88)` }}>
      <circle cx="20" cy="20" r="18" fill="none" stroke={color} strokeWidth="1.4" />
      <circle cx="20" cy="20" r="12" fill="none" stroke={core} strokeWidth="0.9" strokeDasharray="3 2.5" />
      <circle cx="20" cy="20" r="6" fill="none" stroke={color} strokeWidth="1" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <rect key={a} x="19" y="1.5" width="2" height="4" fill={core} transform={`rotate(${a} 20 20)`} />
      ))}
    </svg>
  );
}

function Transform({ color, core }: P) {
  return (
    <div className="jv-anim absolute inset-0" style={{ animation: "jv-pulse 0.5s ease-in-out infinite" }}>
      {[
        [22, 30, 55], [58, 22, 48], [40, 55, 60], [70, 58, 42], [18, 62, 40],
      ].map(([x, y, s], i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${x - s / 2}%`,
            top: `${y - s / 2}%`,
            width: `${s}%`,
            height: `${s}%`,
            background: `radial-gradient(circle, ${i % 2 ? core : color}dd, transparent 72%)`,
            filter: "blur(1px)",
          }}
        />
      ))}
    </div>
  );
}

function Genjutsu({ color, core }: P) {
  return (
    <svg viewBox="0 0 40 40" className="jv-anim absolute inset-0 h-full w-full overflow-visible" style={{ animation: "jv-spin 1.1s linear infinite", filter: `drop-shadow(0 0 7px ${color}aa)` }}>
      <circle cx="20" cy="20" r="17" fill={color} opacity="0.92" />
      <circle cx="20" cy="20" r="17" fill="none" stroke="#12060a" strokeWidth="1.6" />
      <circle cx="20" cy="20" r="4.5" fill="#12060a" />
      {[0, 120, 240].map((a) => (
        <path key={a} d="M20 6 a4 4 0 0 1 4 4 a5.5 5.5 0 0 0 -4 -1.4 a4.3 4.3 0 0 1 0 -2.6 Z" fill="#12060a" transform={`rotate(${a} 20 20)`} />
      ))}
      <circle cx="17" cy="15" r="2.2" fill={core} opacity="0.35" />
    </svg>
  );
}

function Susanoo({ color, core }: P) {
  return (
    <svg viewBox="0 0 40 44" className="jv-anim absolute inset-0 h-full w-full overflow-visible" style={{ animation: "jv-waver 0.7s ease-in-out infinite", filter: `drop-shadow(0 0 9px ${color})` }}>
      {/* ethereal flame giant — hooded warrior silhouette */}
      <path d="M20 1 C30 6 34 14 33 26 C36 32 34 40 30 43 L27 36 L25 43 L20 38 L15 43 L13 36 L10 43 C6 40 4 32 7 26 C6 14 10 6 20 1 Z" fill={color} opacity="0.8" />
      <path d="M20 6 C27 10 29 16 28 24 C30 29 28 35 26 37 L20 32 L14 37 C12 35 10 29 12 24 C11 16 13 10 20 6 Z" fill={core} opacity="0.55" />
      {/* glowing eyes */}
      <circle cx="16" cy="15" r="1.6" fill="#fff" />
      <circle cx="24" cy="15" r="1.6" fill="#fff" />
      {/* ribcage strokes */}
      <path d="M13 22 h14 M12.5 26 h15 M13 30 h14" stroke={core} strokeWidth="1.1" opacity="0.8" />
    </svg>
  );
}

function Taijutsu({ color, core }: P) {
  return (
    <svg viewBox="0 0 40 40" className="jv-anim absolute inset-0 h-full w-full overflow-visible" style={{ animation: "jv-flick 0.2s steps(2,end) infinite", filter: `drop-shadow(0 0 6px ${color}aa)` }}>
      {[...Array(8)].map((_, i) => (
        <polygon key={i} points="20,20 18,12 20,2 22,12" fill={i % 2 ? color : core} transform={`rotate(${i * 45} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="6" fill={core} />
      <circle cx="20" cy="20" r="9" fill="none" stroke={color} strokeWidth="1.4" />
    </svg>
  );
}

function Kamui({ color, core }: P) {
  return (
    <div
      className="jv-anim absolute inset-0 rounded-full"
      style={{
        background: `conic-gradient(from 0deg, #0a0812 0 18%, ${color} 22%, #0a0812 34% 51%, ${color}cc 56%, #0a0812 68% 84%, ${core} 89%, #0a0812 96%)`,
        boxShadow: `0 0 14px 4px ${color}66, inset 0 0 10px #000`,
        animation: "jv-spin-rev 0.6s linear infinite",
      }}
    />
  );
}

const RENDERERS: Record<JutsuKind, (p: P) => React.ReactElement> = {
  rasengan: Rasengan,
  lightning: Lightning,
  fire: Fire,
  amaterasu: Amaterasu,
  water: Water,
  wind: Wind,
  earth: Earth,
  sand: Sand,
  shadow: Shadow,
  clone: Clone,
  summon: Summon,
  transform: Transform,
  genjutsu: Genjutsu,
  susanoo: Susanoo,
  taijutsu: Taijutsu,
  kamui: Kamui,
};
