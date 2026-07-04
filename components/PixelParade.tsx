"use client";

import { useState } from "react";
import PixelNinja from "./pixel/PixelNinja";
import PixelStyles from "./pixel/PixelStyles";

/** A floating pixel heart (for the lovestruck). */
function Heart({ className = "-top-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 7 6"
      className={`pointer-events-none absolute left-1/2 h-4 w-4 -translate-x-1/2 ${className}`}
      style={{ animation: "parade-heart 0.9s ease-in-out infinite" }}
      shapeRendering="crispEdges"
      aria-hidden
    >
      <rect x="1" y="0" width="2" height="1" fill="#e0484f" />
      <rect x="4" y="0" width="2" height="1" fill="#e0484f" />
      <rect x="0" y="1" width="7" height="2" fill="#e0484f" />
      <rect x="1" y="3" width="5" height="1" fill="#e0484f" />
      <rect x="2" y="4" width="3" height="1" fill="#e0484f" />
      <rect x="3" y="5" width="1" height="1" fill="#e0484f" />
    </svg>
  );
}

/** A little manga speech bubble that pops above a character. */
function Bubble({ text }: { text: string }) {
  return (
    <div
      className="parade-bubble pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-gold-dim/50 bg-[#f3ead2] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#2a2320] shadow-[0_4px_12px_rgba(0,0,0,0.45)]"
    >
      {text}
      <span className="absolute left-1/2 top-full h-0 w-0 -translate-x-1/2 border-x-[5px] border-t-[6px] border-x-transparent border-t-[#f3ead2]" />
    </div>
  );
}

type Scene = {
  id: string;
  dur: number; // seconds to cross the screen
  render: (stopped: boolean) => React.ReactNode;
};

/**
 * A single lane at the bottom of the page. One little scene walks fully
 * across (left → right), exits, and only THEN does the next enter — a beat
 * behind. Click a walker to make it stop for a moment and say its line.
 */
const SCENES: Scene[] = [
  {
    id: "naruto-stroll",
    dur: 8,
    render: (stopped) => (
      <span className="p-still relative inline-block">
        <PixelNinja id="narutostroll" scale={4} anim="calm" />
        {stopped && <Bubble text="Dattebayo!" />}
      </span>
    ),
  },
  {
    id: "sasuke-chase",
    dur: 6,
    render: (stopped) => (
      <div className="flex items-end gap-6">
        <span className="relative inline-block">
          <PixelNinja id="sakura" scale={4} anim="energetic" active />
          <Heart />
        </span>
        <span className="relative inline-block">
          <PixelNinja id="ino" scale={4} anim="energetic" active />
          <Heart />
        </span>
        <span className="relative inline-block">
          <PixelNinja id="sasuke" scale={4} anim="energetic" active />
          {stopped && <Bubble text="Let me go — I need to train!" />}
        </span>
      </div>
    ),
  },
  {
    id: "kakashi-pakkun",
    dur: 9,
    render: (stopped) => (
      <div className="flex items-end gap-2">
        <span
          className="inline-block origin-bottom transition-transform duration-300"
          style={{ transform: stopped ? "rotate(-7deg)" : "none" }}
        >
          <PixelNinja id="kakashi" scale={4} anim="sway" />
        </span>
        <span className="relative inline-block">
          <PixelNinja id="pakkun" scale={4} anim="energetic" active={stopped} />
          {stopped && <Heart className="-top-3" />}
        </span>
      </div>
    ),
  },
  {
    id: "jiraiya-research",
    dur: 6.5,
    render: (stopped) => (
      <div className="flex items-end gap-5">
        <span className="relative inline-block">
          <PixelNinja id="jiraiya" scale={4} anim="bold" active />
          <Heart />
          {stopped && <Bubble text="These girls are cute." />}
        </span>
        <PixelNinja id="girlA" scale={4} anim="shy" active />
        <PixelNinja id="girlB" scale={4} anim="shy" active />
      </div>
    ),
  },
];

export default function PixelParade() {
  const [i, setI] = useState(0);
  const [stopped, setStopped] = useState(false);
  const scene = SCENES[i];

  // when a walker finishes crossing, send in the next one a beat later
  const onCross = (e: React.AnimationEvent) => {
    if (e.target !== e.currentTarget) return; // ignore bubbling sprite loops
    window.setTimeout(() => {
      setStopped(false);
      setI((n) => (n + 1) % SCENES.length);
    }, 850);
  };

  // poke a walker → it halts and speaks for ~1.5s, then walks on
  const onPoke = () => {
    if (stopped) return;
    setStopped(true);
    window.setTimeout(() => setStopped(false), 1500);
  };

  return (
    <div
      className="parade pointer-events-none fixed inset-x-0 bottom-0 z-20 h-32 overflow-hidden"
      aria-hidden
    >
      <PixelStyles />
      <style>{`
        @keyframes parade-ltr {
          from { transform: translateX(-360px); }
          to { transform: translateX(100vw); }
        }
        /* keep Naruto's hands clasped behind his head */
        .p-still .px-armL, .p-still .px-armR { animation: none !important; }
        @keyframes parade-heart {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.9; }
          50% { transform: translateY(-5px) scale(1.15); opacity: 1; }
        }
        @keyframes bubble-pop {
          0% { transform: translateX(-50%) scale(0.5); opacity: 0; }
          60% { transform: translateX(-50%) scale(1.08); opacity: 1; }
          100% { transform: translateX(-50%) scale(1); opacity: 1; }
        }
        .parade-bubble { animation: bubble-pop 0.24s cubic-bezier(.3,1.5,.5,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .parade { display: none; }
        }
      `}</style>

      <div
        key={i}
        className="pointer-events-auto absolute bottom-1 left-0 cursor-pointer"
        style={{
          animation: `parade-ltr ${scene.dur}s linear both`,
          animationPlayState: stopped ? "paused" : "running",
          willChange: "transform",
        }}
        onAnimationEnd={onCross}
        onClick={onPoke}
        title="poke me"
      >
        {scene.render(stopped)}
      </div>
    </div>
  );
}
