"use client";

import type { JutsuKind } from "./fx/classify";

/**
 * A looping, per-jutsu signature effect layered OVER a real character art panel
 * (no pixel art here — this is the cinematic side of the shrine). Each jutsu
 * gets a visually distinct animation: a spun rasengan orb, crackling chidori
 * arcs, rising fire embers, drifting shadow-clone echoes, a rotating summoning
 * seal, or a transformation shimmer.
 */
export default function JutsuAura({ fx, color }: { fx: JutsuKind; color: string }) {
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
        @keyframes ja-wave { 0% { transform:translateX(-8%) } 50% { transform:translateX(4%) } 100% { transform:translateX(-8%) } }
        @keyframes ja-ripple { 0% { transform:scale(.4); opacity:.8 } 100% { transform:scale(1.8); opacity:0 } }
        @keyframes ja-slice { 0% { transform:translateX(-130%) rotate(var(--rot)); opacity:0 } 12% { opacity:1 } 88% { opacity:1 } 100% { transform:translateX(180%) rotate(var(--rot)); opacity:0 } }
        @keyframes ja-rumble { 0%,100% { transform:translateY(0) } 25% { transform:translateY(2px) } 50% { transform:translateY(-2px) } 75% { transform:translateY(1px) } }
        @keyframes ja-orbit { from { transform:rotate(0) translateX(var(--orb)) rotate(0) } to { transform:rotate(360deg) translateX(var(--orb)) rotate(-360deg) } }
        @keyframes ja-creep { 0%,100% { transform:scaleY(1) skewX(0) } 50% { transform:scaleY(1.18) skewX(-6deg) } }
        @keyframes ja-loom { 0%,100% { opacity:.35; transform:translateY(6px) scale(.98) } 50% { opacity:.75; transform:translateY(0) scale(1.02) } }
        @keyframes ja-dash { 0% { transform:translateX(-120%); opacity:0 } 15% { opacity:.9 } 85% { opacity:.9 } 100% { transform:translateX(160%); opacity:0 } }
        @media (prefers-reduced-motion: reduce) { .ja-anim { animation: none !important; } }
      `}</style>
      <Effect fx={fx} color={color} />
    </div>
  );
}

function Effect({ fx, color }: { fx: JutsuKind; color: string }) {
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

  if (fx === "amaterasu") {
    return (
      <>
        {/* light-swallowing haze */}
        <div
          className="ja-anim absolute inset-x-0 bottom-0 h-2/3"
          style={{ background: "radial-gradient(70% 85% at 50% 98%, rgba(10,8,12,0.9), rgba(60,10,12,0.4) 55%, transparent 78%)", animation: "ja-glow 1.6s ease-in-out infinite" }}
        />
        {/* black flames with a crimson rim */}
        {[...Array(7)].map((_, i) => {
          const left = 18 + ((i * 47) % 62);
          const h = 90 + (i % 4) * 45;
          return (
            <svg
              key={i}
              viewBox="0 0 40 60"
              className="ja-anim absolute bottom-[8%]"
              style={{ left: `${left}%`, width: h * 0.5, height: h, animation: `ja-fireflick ${0.45 + (i % 3) * 0.12}s steps(3,end) infinite`, filter: "drop-shadow(0 0 14px rgba(194,42,34,0.75))" }}
            >
              <path d="M20 2 C26 18 34 22 29 36 C34 46 26 58 20 58 C14 58 6 46 11 36 C6 22 14 18 20 2 Z" fill="#c22a22" />
              <path d="M20 8 C25 20 30 24 26 36 C30 44 24 54 20 54 C16 54 10 44 14 36 C10 24 15 20 20 8 Z" fill="#0c0c12" />
            </svg>
          );
        })}
        {/* dying embers */}
        {[...Array(8)].map((_, i) => (
          <span
            key={`e${i}`}
            className="ja-anim absolute rounded-full"
            style={{ left: `${24 + i * 8}%`, bottom: "14%", width: 4, height: 4, background: "#c22a22", boxShadow: "0 0 8px #c22a22", animation: `ja-rise ${1.8 + (i % 4) * 0.3}s ease-in ${(i % 5) * 0.3}s infinite` }}
          />
        ))}
      </>
    );
  }

  if (fx === "water") {
    return (
      <>
        {/* rolling water sheet */}
        <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="ja-anim absolute inset-x-[-8%] bottom-0 h-[36%] w-[116%]" style={{ animation: "ja-wave 3.4s ease-in-out infinite", filter: "drop-shadow(0 0 20px rgba(63,160,216,0.5))" }}>
          <path d="M0 120 L0 60 C50 40 90 76 150 58 C210 40 260 74 320 56 C360 44 380 52 400 46 L400 120 Z" fill={`${color}66`} />
          <path d="M0 120 L0 86 C70 70 130 96 200 82 C280 66 330 94 400 78 L400 120 Z" fill={`${color}99`} />
        </svg>
        {/* expanding ripples */}
        {[...Array(3)].map((_, i) => (
          <span
            key={i}
            className="ja-anim absolute bottom-[10%] left-1/2 h-24 w-48 -translate-x-1/2 rounded-[100%] border"
            style={{ borderColor: `${color}aa`, animation: `ja-ripple 2.6s ease-out ${i * 0.85}s infinite` }}
          />
        ))}
        {/* rising droplets */}
        {[...Array(8)].map((_, i) => (
          <span
            key={`d${i}`}
            className="ja-anim absolute rounded-full"
            style={{ left: `${22 + i * 8}%`, bottom: "16%", width: 5, height: 5, background: color, boxShadow: `0 0 8px ${color}`, animation: `ja-rise ${1.6 + (i % 4) * 0.3}s ease-in ${(i % 5) * 0.32}s infinite` }}
          />
        ))}
      </>
    );
  }

  if (fx === "wind") {
    return (
      <>
        {/* crescent blades slicing through */}
        {[...Array(4)].map((_, i) => (
          <svg
            key={i}
            viewBox="0 0 120 30"
            className="ja-anim absolute h-8 w-40"
            style={{ top: `${22 + i * 17}%`, left: 0, ["--rot" as string]: `${-8 + (i % 3) * 8}deg`, animation: `ja-slice ${1.6 + (i % 3) * 0.4}s linear ${i * 0.5}s infinite`, filter: `drop-shadow(0 0 8px ${color})` }}
          >
            <path d="M0 15 C30 3 90 3 120 13 C88 10 34 12 0 15 Z" fill="#ecfff8" />
            <path d="M0 16 C30 26 90 26 120 17 C88 22 34 21 0 16 Z" fill={color} opacity="0.8" />
          </svg>
        ))}
        {/* streaking air lines */}
        {[...Array(8)].map((_, i) => (
          <span
            key={`l${i}`}
            className="ja-anim absolute h-px w-40"
            style={{ top: `${12 + i * 10}%`, background: `linear-gradient(90deg, transparent, ${color}cc, transparent)`, animation: `ja-dash ${1 + (i % 4) * 0.35}s linear ${(i % 5) * 0.4}s infinite` }}
          />
        ))}
      </>
    );
  }

  if (fx === "earth") {
    return (
      <>
        {/* jutting rock silhouettes trembling with power */}
        <svg viewBox="0 0 400 140" preserveAspectRatio="none" className="ja-anim absolute inset-x-0 bottom-0 h-[34%] w-full" style={{ animation: "ja-rumble 0.5s linear infinite", filter: `drop-shadow(0 0 16px ${color}66)` }}>
          <polygon points="30,140 60,34 88,140" fill={`${color}cc`} />
          <polygon points="70,140 108,10 142,140" fill={color} />
          <polygon points="128,140 150,60 176,140" fill={`${color}99`} />
          <polygon points="240,140 274,22 306,140" fill={color} />
          <polygon points="292,140 320,52 350,140" fill={`${color}bb`} />
          <rect x="0" y="128" width="400" height="12" fill={`${color}88`} />
        </svg>
        {/* floating rubble */}
        {[...Array(7)].map((_, i) => (
          <span
            key={i}
            className="ja-anim absolute"
            style={{ left: `${18 + i * 11}%`, bottom: "26%", width: 7 + (i % 3) * 4, height: 7 + (i % 3) * 4, background: i % 2 ? color : `${color}99`, transform: `rotate(${i * 31}deg)`, animation: `ja-rise ${2.2 + (i % 4) * 0.4}s ease-in ${(i % 5) * 0.4}s infinite` }}
          />
        ))}
      </>
    );
  }

  if (fx === "sand") {
    return (
      <div className="absolute inset-0">
        {/* orbiting grains — a slow protective vortex */}
        {[...Array(14)].map((_, i) => (
          <span
            key={i}
            className="ja-anim absolute left-1/2 top-[55%] rounded-full"
            style={{
              ["--orb" as string]: `${60 + (i % 5) * 34}px`,
              width: 6 + (i % 4) * 5,
              height: 6 + (i % 4) * 5,
              background: i % 3 ? color : `${color}88`,
              filter: "blur(0.5px)",
              boxShadow: `0 0 10px ${color}88`,
              animation: `ja-orbit ${3.5 + (i % 5) * 1.1}s linear ${-(i * 0.6)}s infinite`,
            }}
          />
        ))}
        {/* drifting dust haze */}
        <div className="ja-anim absolute inset-x-0 bottom-0 h-1/2" style={{ background: `radial-gradient(70% 80% at 50% 100%, ${color}44, transparent 72%)`, animation: "ja-glow 2.2s ease-in-out infinite" }} />
      </div>
    );
  }

  if (fx === "shadow") {
    return (
      <>
        {/* creeping ground shadow */}
        <div className="absolute inset-x-0 bottom-0 h-1/3" style={{ background: "linear-gradient(to top, rgba(8,6,14,0.92), transparent)" }} />
        {/* grasping tendrils */}
        {[...Array(6)].map((_, i) => (
          <svg
            key={i}
            viewBox="0 0 30 100"
            className="ja-anim absolute bottom-0 origin-bottom"
            style={{ left: `${12 + i * 15}%`, width: 26, height: 120 + (i % 3) * 60, animation: `ja-creep ${1.4 + (i % 3) * 0.5}s ease-in-out ${i * 0.22}s infinite`, filter: `drop-shadow(0 0 8px ${color}aa)` }}
          >
            <path d="M15 100 C6 76 22 62 12 40 C6 26 16 12 15 0 C22 16 12 30 20 46 C26 62 10 78 15 100 Z" fill="#14101f" stroke={color} strokeWidth="1.4" />
          </svg>
        ))}
      </>
    );
  }

  if (fx === "genjutsu") {
    return (
      <>
        {/* crimson haze */}
        <div className="ja-anim absolute inset-0" style={{ background: `radial-gradient(60% 60% at 50% 45%, ${color}26, transparent 72%)`, animation: "ja-glow 2.4s ease-in-out infinite" }} />
        {/* a vast, slowly turning tomoe ring */}
        <div className="ja-anim absolute left-1/2 top-[44%] h-[52vmin] max-h-[380px] w-[52vmin] max-w-[380px] -translate-x-1/2 -translate-y-1/2" style={{ animation: "ja-spin 9s linear infinite" }}>
          <div className="absolute inset-0 rounded-full border-2" style={{ borderColor: `${color}88`, boxShadow: `0 0 44px ${color}44, inset 0 0 30px ${color}22` }} />
          {[0, 120, 240].map((a) => (
            <span
              key={a}
              className="absolute left-1/2 top-1/2 h-7 w-7 rounded-full"
              style={{ background: "#12060a", border: `2px solid ${color}`, transform: `rotate(${a}deg) translateY(-24vmin) translate(-50%,0)`, boxShadow: `0 0 12px ${color}aa` }}
            />
          ))}
        </div>
      </>
    );
  }

  if (fx === "susanoo") {
    return (
      <>
        <div className="ja-anim absolute inset-x-0 bottom-0 h-3/4" style={{ background: `radial-gradient(60% 90% at 50% 100%, ${color}40, transparent 70%)`, animation: "ja-glow 1.8s ease-in-out infinite" }} />
        {/* looming ethereal guardian */}
        <svg viewBox="0 0 40 44" className="ja-anim absolute bottom-0 left-1/2 h-[88%] w-auto -translate-x-1/2" style={{ animation: "ja-loom 2.6s ease-in-out infinite", filter: `drop-shadow(0 0 40px ${color}aa)` }}>
          <path d="M20 1 C30 6 34 14 33 26 C36 32 34 40 30 43 L27 36 L25 43 L20 38 L15 43 L13 36 L10 43 C6 40 4 32 7 26 C6 14 10 6 20 1 Z" fill={color} opacity="0.4" />
          <circle cx="16" cy="15" r="1.3" fill="#fff" />
          <circle cx="24" cy="15" r="1.3" fill="#fff" />
          <path d="M13 22 h14 M12.5 26 h15 M13 30 h14" stroke={color} strokeWidth="0.9" opacity="0.9" />
        </svg>
        {/* chakra flames */}
        {[...Array(6)].map((_, i) => (
          <span
            key={i}
            className="ja-anim absolute bottom-0 rounded-full"
            style={{ left: `${22 + i * 11}%`, width: 30, height: 80 + (i % 3) * 40, background: `radial-gradient(ellipse at 50% 90%, ${color}66, transparent 72%)`, filter: "blur(4px)", animation: `ja-rise ${2 + (i % 3) * 0.5}s ease-in ${(i % 4) * 0.4}s infinite` }}
          />
        ))}
      </>
    );
  }

  if (fx === "taijutsu") {
    return (
      <>
        {/* streaking dash lines — pure speed */}
        {[...Array(9)].map((_, i) => (
          <span
            key={i}
            className="ja-anim absolute h-[2px] w-48"
            style={{ top: `${16 + i * 8}%`, background: `linear-gradient(90deg, transparent, ${color}dd, transparent)`, animation: `ja-dash ${0.8 + (i % 4) * 0.25}s linear ${(i % 5) * 0.3}s infinite` }}
          />
        ))}
        {/* flickering impact star */}
        <svg viewBox="0 0 100 100" className="ja-anim absolute right-[16%] top-[38%] h-28 w-28" style={{ animation: "ja-flicker 0.9s steps(2,end) infinite", filter: `drop-shadow(0 0 14px ${color}aa)` }}>
          {[...Array(8)].map((_, i) => (
            <polygon key={i} points="50,50 46,36 50,12 54,36" fill={i % 2 ? color : "#fff"} transform={`rotate(${i * 45} 50 50)`} />
          ))}
          <circle cx="50" cy="50" r="9" fill="#fff" />
        </svg>
      </>
    );
  }

  if (fx === "kamui") {
    return (
      <>
        <div className="ja-anim absolute inset-0" style={{ background: `radial-gradient(50% 50% at 55% 42%, ${color}22, transparent 70%)`, animation: "ja-glow 2s ease-in-out infinite" }} />
        {/* the slow-turning void */}
        <div
          className="ja-anim absolute left-[55%] top-[42%] h-[46vmin] max-h-[330px] w-[46vmin] max-w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: `conic-gradient(from 0deg, transparent 0 14%, ${color}66 20%, transparent 30% 46%, ${color}99 54%, transparent 64% 80%, ${color}44 88%, transparent 96%)`,
            boxShadow: `inset 0 0 60px rgba(0,0,0,0.8), 0 0 50px ${color}33`,
            animation: "ja-spin 5s linear infinite reverse",
          }}
        />
        <div className="absolute left-[55%] top-[42%] h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black" style={{ boxShadow: `0 0 34px 8px ${color}55` }} />
      </>
    );
  }

  return null;
}
