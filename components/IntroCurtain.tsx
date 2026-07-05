"use client";

import { useEffect, useRef, useState } from "react";
import PixelNinja from "./pixel/PixelNinja";
import PixelStyles from "./pixel/PixelStyles";

type Phase = "walkin" | "msg1" | "msg2" | "open" | "done";

const MESSAGES = [
  "Welcome to the world of Naruto",
  "Here you can do everything you wished as a Naruto fan",
];

const SEEN_KEY = "naruto:intro-seen";
// survives React StrictMode's dev double-mount within a single page load, so
// the throwaway first mount can't trick the real one into skipping.
let hasPlayed = false;

/** A manga-style speech bubble that pops above Kakashi. */
function IntroBubble({ text }: { text: string }) {
  return (
    <div className="intro-bubble pointer-events-none absolute bottom-full left-1/2 z-10 mb-6 w-max max-w-[86vw] -translate-x-1/2">
      <div
        className="relative rounded-2xl border-[3px] border-[#111] bg-white px-5 py-3 text-center sm:px-7 sm:py-4"
        style={{
          fontFamily: "var(--font-bangers), 'Impact', 'Arial Black', sans-serif",
          fontSize: "clamp(15px, 2.6vw, 22px)",
          letterSpacing: "0.06em",
          lineHeight: 1.25,
          color: "#111",
          boxShadow: "5px 5px 0 rgba(0,0,0,0.35)",
        }}
      >
        {text}
      </div>
      <svg
        className="absolute left-1/2 top-full h-5 w-6 -translate-x-1/2"
        viewBox="0 0 24 20"
        fill="none"
        aria-hidden
      >
        <path d="M4 0 L12 20 L14 0" fill="white" />
        <path d="M4 0 L12 20" stroke="#111" strokeWidth="3" />
        <path d="M12 20 L14 0" stroke="#111" strokeWidth="3" />
        <rect x="2" y="0" width="14" height="3" fill="white" />
      </svg>
    </div>
  );
}

/**
 * First-load opening: the curtain hangs shut while Kakashi strolls in alone,
 * reaches the centre and speaks two lines of welcome, then vanishes in a puff
 * of smoke as the two curtain panels part to reveal the shrine. Plays once per
 * browser session; respects reduced-motion; skippable.
 */
export default function IntroCurtain() {
  const [phase, setPhase] = useState<Phase>("walkin");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    // `?intro` (any value) forces a replay — handy for testing / "watch again"
    const force = new URLSearchParams(window.location.search).has("intro");
    const seen = sessionStorage.getItem(SEEN_KEY);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!force && (hasPlayed || seen || reduce)) {
      setPhase("done");
      return;
    }
    // mark seen only when it FINISHES, so a torn-down dev mount doesn't skip it
    const finish = () => {
      hasPlayed = true;
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
      setPhase("done");
    };
    // walk-in (0–1.6s) → line 1 → line 2 → curtain opens → gone
    timers.current = [
      window.setTimeout(() => setPhase("msg1"), 1600),
      window.setTimeout(() => setPhase("msg2"), 3500),
      window.setTimeout(() => setPhase("open"), 5600),
      window.setTimeout(finish, 6700),
    ];
    return () => timers.current.forEach((id) => clearTimeout(id));
  }, []);

  const skip = () => {
    timers.current.forEach((id) => clearTimeout(id));
    hasPlayed = true;
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
    setPhase("open");
    window.setTimeout(() => setPhase("done"), 900);
  };

  if (phase === "done") return null;

  const opening = phase === "open";

  return (
    <div
      className="intro-curtain fixed inset-0 z-[300] overflow-hidden"
      role="dialog"
      aria-label="Intro"
      style={{ pointerEvents: opening ? "none" : "auto" }}
    >
      <PixelStyles />
      <style>{`
        @keyframes intro-walk {
          from { transform: translateX(-62vw); }
          to   { transform: translateX(0); }
        }
        .intro-kakashi { animation: intro-walk 1.6s cubic-bezier(.35,.08,.4,1) both; }
        @keyframes intro-bubble-pop {
          0%   { transform: translateX(-50%) scale(0) rotate(-6deg); opacity: 0; }
          55%  { transform: translateX(-50%) scale(1.14) rotate(2deg); opacity: 1; }
          75%  { transform: translateX(-50%) scale(0.95) rotate(-1deg); opacity: 1; }
          100% { transform: translateX(-50%) scale(1) rotate(0deg); opacity: 1; }
        }
        .intro-bubble { animation: intro-bubble-pop 0.34s cubic-bezier(.2,1.4,.4,1) both; }
        @keyframes intro-poof {
          0%   { opacity: 0; transform: translate(-50%, 10%) scale(0.4); }
          40%  { opacity: 0.95; transform: translate(-50%, -6%) scale(1.25); }
          100% { opacity: 0; transform: translate(-50%, -22%) scale(1.9); }
        }
        .intro-poof { animation: intro-poof 0.9s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .intro-kakashi, .intro-bubble, .intro-poof { animation: none !important; }
        }
      `}</style>

      {/* ---- curtain panels (part in the "open" phase) ---- */}
      <div
        className="absolute inset-y-0 left-0 w-1/2"
        style={{
          background:
            "linear-gradient(90deg, #06070b 0%, #0a0c13 82%, #10131c 100%)",
          transform: opening ? "translateX(-102%)" : "translateX(0)",
          transition: "transform 1.05s cubic-bezier(.7,0,.2,1)",
        }}
      >
        {/* fabric weave + hanging top band */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "repeating-linear-gradient(90deg, rgba(255,255,255,0.022) 0 2px, transparent 2px 24px)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/70 to-transparent" />
        <div className="absolute right-0 inset-y-0 w-px bg-gold-dim/25" />
      </div>
      <div
        className="absolute inset-y-0 right-0 w-1/2"
        style={{
          background:
            "linear-gradient(270deg, #06070b 0%, #0a0c13 82%, #10131c 100%)",
          transform: opening ? "translateX(102%)" : "translateX(0)",
          transition: "transform 1.05s cubic-bezier(.7,0,.2,1)",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "repeating-linear-gradient(90deg, rgba(255,255,255,0.022) 0 2px, transparent 2px 24px)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/70 to-transparent" />
        <div className="absolute left-0 inset-y-0 w-px bg-gold-dim/25" />
      </div>

      {/* faint moon glow behind the seam */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(circle, rgba(240,230,200,0.10), transparent 68%)",
          opacity: opening ? 0 : 1,
          transition: "opacity 0.5s",
        }}
      />

      {/* ground line under Kakashi */}
      <div
        className="absolute left-1/2 h-px w-72 max-w-[70vw] -translate-x-1/2 bg-gold-dim/20"
        style={{
          bottom: "22%",
          opacity: opening ? 0 : 1,
          transition: "opacity 0.4s",
        }}
      />

      {/* ---- Kakashi, walking in alone ---- */}
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{ bottom: "22%" }}
      >
        <div className="intro-kakashi relative">
          {opening && (
            <div
              className="intro-poof absolute left-1/2 top-1/2 h-32 w-32 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(226,228,232,0.95), rgba(180,184,190,0.5) 45%, transparent 72%)",
              }}
            />
          )}
          <div
            style={{
              opacity: opening ? 0 : 1,
              transform: opening ? "scale(0.8)" : "scale(1)",
              transition: "opacity 0.35s, transform 0.35s",
            }}
          >
            <PixelNinja id="kakashi" scale={11} anim="energetic" active />
          </div>

          {phase === "msg1" && <IntroBubble text={MESSAGES[0]} />}
          {phase === "msg2" && <IntroBubble text={MESSAGES[1]} />}
        </div>
      </div>

      {/* skip */}
      {!opening && (
        <button
          onClick={skip}
          className="absolute bottom-6 right-6 z-20 border border-gold-dim/40 bg-black/40 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-foreground/60 backdrop-blur-sm transition-colors hover:border-vermillion-bright hover:text-vermillion-bright"
        >
          Skip →
        </button>
      )}
    </div>
  );
}
