"use client";

import type { JutsuSound } from "../rasengan/sound";

/**
 * A looping, per-jutsu signature effect layered OVER a real character art panel
 * (no pixel art here — this is the cinematic side of the shrine). Each jutsu
 * gets a visually distinct animation: a spun rasengan orb, crackling chidori
 * arcs, rising fire embers, drifting shadow-clone echoes, a rotating summoning
 * seal, or a transformation shimmer.
 */
export default function JutsuAura({ fx, color }: { fx: JutsuSound; color: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>{`
        @keyframes ja-spin { to { transform: rotate(360deg); } }
        @keyframes ja-pulse { 0%,100% { transform:scale(1); opacity:.8 } 50% { transform:scale(1.12); opacity:1 } }
        @keyframes ja-flicker { 0%,100% { opacity:.12 } 8% { opacity:1 } 17% { opacity:.25 } 26% { opacity:.9 } 44% { opacity:.15 } 62% { opacity:.85 } 80% { opacity:.3 } }
        @keyframes ja-rise { 0% { transform:translateY(0) scale(1); opacity:0 } 12% { opacity:1 } 100% { transform:translateY(-300px) scale(.25); opacity:0 } }
        @keyframes ja-echo { 0%,100% { opacity:0; transform:translateX(0) } 50% { opacity:.5; transform:translateX(var(--dx)) } }
        @keyframes ja-sheen { 0% { transform:translateX(-140%) skewX(-12deg) } 100% { transform:translateX(180%) skewX(-12deg) } }
        @keyframes ja-puff { 0% { transform:translate(0,0) scale(.4); opacity:0 } 25% { opacity:.55 } 100% { transform:translate(var(--px), -90px) scale(1.7); opacity:0 } }
        @keyframes ja-glow { 0%,100% { opacity:.45; transform:scale(1) } 50% { opacity:.85; transform:scale(1.08) } }
        @keyframes ja-drift { 0% { transform:translateY(0); opacity:0 } 20% { opacity:.9 } 100% { transform:translateY(-160px); opacity:0 } }
        @keyframes ja-fireflick { 0%,100% { opacity:.9 } 30% { opacity:1 } 55% { opacity:.78 } 80% { opacity:.97 } }
        @keyframes ja-smoke { 0% { transform:translateY(24px) scale(.45); opacity:0 } 28% { opacity:.5 } 100% { transform:translateY(-150px) scale(1.6); opacity:0 } }
        @media (prefers-reduced-motion: reduce) { .ja-anim { animation: none !important; } }
      `}</style>
      <Effect fx={fx} color={color} />
    </div>
  );
}

function Effect({ fx, color }: { fx: JutsuSound; color: string }) {
  if (fx === "rasengan") {
    return (
      <div className="absolute right-[18%] top-[42%]">
        <div
          className="ja-anim h-24 w-24 rounded-full"
          style={{
            background: `conic-gradient(from 0deg, ${color}, #ffffff, ${color}, #bfe9ff, ${color})`,
            boxShadow: `0 0 34px 10px ${color}cc, inset 0 0 20px rgba(255,255,255,0.85)`,
            animation: "ja-spin 0.5s linear infinite",
          }}
        />
        <div
          className="ja-anim absolute inset-0 rounded-full"
          style={{ boxShadow: `0 0 56px 16px ${color}66`, animation: "ja-pulse 1.1s ease-in-out infinite" }}
        />
      </div>
    );
  }

  if (fx === "lightning") {
    return (
      <>
        <div
          className="ja-anim absolute inset-0"
          style={{ background: `radial-gradient(60% 60% at 55% 45%, ${color}22, transparent 70%)`, animation: "ja-flicker 0.7s steps(2,end) infinite" }}
        />
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[
            "M60 26 L54 42 L63 44 L50 70",
            "M70 30 L65 46 L74 48 L63 74",
            "M52 24 L57 40 L49 42 L55 62",
            "M76 42 L69 55 L79 57 L70 76",
            "M58 48 L52 60 L62 62 L54 78",
            "M46 34 L52 48 L44 50 L50 66",
          ].map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={i % 2 ? "#ffffff" : color}
              strokeWidth={i % 2 ? 0.9 : 1.5}
              className="ja-anim"
              style={{ filter: `drop-shadow(0 0 3px ${color})`, animation: `ja-flicker ${0.5 + i * 0.05}s steps(2, end) infinite` }}
            />
          ))}
        </svg>
      </>
    );
  }

  if (fx === "fire") {
    return (
      <>
        {/* heat glow */}
        <div
          className="ja-anim absolute inset-x-0 bottom-0 h-2/3"
          style={{ background: `radial-gradient(68% 82% at 50% 96%, ${color}88, ${color}22 46%, transparent 74%)`, animation: "ja-glow 1.3s ease-in-out infinite" }}
        />
        {/* roiling fireball — turbulence-displaced flame */}
        <svg
          viewBox="0 0 200 220"
          className="ja-anim absolute left-1/2 top-[30%] h-[52%] -translate-x-1/2"
          style={{ animation: "ja-fireflick 0.4s steps(3, end) infinite", filter: "drop-shadow(0 0 22px rgba(255,120,40,0.8))" }}
        >
          <defs>
            <filter id="ja-fire-turb" x="-45%" y="-45%" width="190%" height="190%">
              <feTurbulence type="fractalNoise" baseFrequency="0.018 0.05" numOctaves="3" seed="4" result="t">
                <animate attributeName="seed" values="1;9;1" dur="1.3s" repeatCount="indefinite" />
              </feTurbulence>
              <feDisplacementMap in="SourceGraphic" in2="t" scale="22" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <radialGradient id="ja-fireg" cx="50%" cy="62%" r="55%">
              <stop offset="0%" stopColor="#fff6d0" />
              <stop offset="34%" stopColor="#ffcb52" />
              <stop offset="62%" stopColor="#ff852a" />
              <stop offset="84%" stopColor="#d8371c" />
              <stop offset="100%" stopColor="rgba(120,20,10,0)" />
            </radialGradient>
          </defs>
          <g filter="url(#ja-fire-turb)">
            {/* licking flame + core */}
            <path d="M100 8 C114 62 154 74 130 124 C154 158 122 206 100 212 C78 206 46 158 70 124 C46 74 86 62 100 8 Z" fill="url(#ja-fireg)" />
            <circle cx="100" cy="138" r="60" fill="url(#ja-fireg)" />
          </g>
        </svg>
        {/* embers */}
        {[...Array(12)].map((_, i) => {
          const left = 28 + ((i * 43) % 44);
          const size = 4 + (i % 4) * 3;
          return (
            <span
              key={i}
              className="ja-anim absolute rounded-full"
              style={{
                left: `${left}%`,
                bottom: "12%",
                width: size,
                height: size,
                background: i % 3 ? color : "#ffd27a",
                boxShadow: `0 0 8px ${color}`,
                animation: `ja-rise ${1.4 + (i % 5) * 0.25}s ease-in ${(i % 7) * 0.2}s infinite`,
              }}
            />
          );
        })}
      </>
    );
  }

  if (fx === "clone") {
    return (
      <>
        {/* offset chakra echoes — the "clone" doubling */}
        {[-1, 1].map((dir, i) => (
          <div
            key={i}
            className="ja-anim absolute inset-y-[8%] left-1/2 w-[34%] -translate-x-1/2 rounded-[40%]"
            style={{
              ["--dx" as string]: `${dir * 60}px`,
              background: `radial-gradient(50% 60% at 50% 45%, ${color}44, transparent 70%)`,
              filter: "blur(4px)",
              animation: `ja-echo 2.4s ease-in-out ${i * 0.4}s infinite`,
            }}
          />
        ))}
        {/* rising chakra wisps */}
        {[...Array(9)].map((_, i) => (
          <span
            key={`w${i}`}
            className="ja-anim absolute rounded-full"
            style={{
              left: `${20 + i * 7}%`,
              bottom: "14%",
              width: 4,
              height: 12,
              background: color,
              boxShadow: `0 0 8px ${color}`,
              opacity: 0,
              animation: `ja-drift ${1.8 + (i % 4) * 0.3}s ease-in ${(i % 5) * 0.28}s infinite`,
            }}
          />
        ))}
      </>
    );
  }

  if (fx === "summon") {
    const zodiac = ["RAT","OX","TGR","RBT","DRG","SNK","HRS","RAM","MNK","BRD","DOG","BOR"];
    return (
      <div className="absolute left-1/2 bottom-[6%] h-[42vmin] max-h-[300px] w-[42vmin] max-w-[300px] -translate-x-1/2">
        <div className="ja-anim absolute inset-0" style={{ animation: "ja-spin 16s linear infinite" }}>
          <div className="absolute inset-0 rounded-full border" style={{ borderColor: `${color}aa`, boxShadow: `0 0 50px ${color}44` }} />
          <div className="absolute inset-[14%] rounded-full border" style={{ borderColor: `${color}66` }} />
          <div className="absolute inset-[30%] rounded-full border" style={{ borderColor: `${color}88` }} />
          {zodiac.map((z, i) => (
            <span
              key={z}
              className="font-kanji absolute left-1/2 top-1/2 text-[10px]"
              style={{ color: `${color}cc`, transform: `rotate(${i * 30}deg) translateY(-20vmin)` }}
            >
              {z}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (fx === "transform") {
    return (
      <>
        {/* transformation shimmer */}
        <div
          className="ja-anim absolute inset-y-0 left-0 w-1/3"
          style={{ background: `linear-gradient(90deg, transparent, ${color}55, transparent)`, animation: "ja-sheen 2.6s ease-in-out infinite" }}
        />
        {/* billowing curl of henge smoke */}
        {[...Array(7)].map((_, i) => {
          const left = 20 + ((i * 53) % 60);
          const size = 60 + (i % 4) * 28;
          const tint = i % 2 ? "rgba(236,232,244,0.5)" : `${color}55`;
          return (
            <span
              key={i}
              className="ja-anim absolute rounded-full blur-lg"
              style={{
                left: `${left}%`,
                bottom: "14%",
                width: size,
                height: size,
                background: `radial-gradient(circle, ${tint}, transparent 70%)`,
                animation: `ja-smoke ${2 + (i % 4) * 0.5}s ease-out ${(i % 6) * 0.34}s infinite`,
              }}
            />
          );
        })}
      </>
    );
  }

  return null;
}
