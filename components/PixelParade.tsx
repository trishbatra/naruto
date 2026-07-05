"use client";

import { useState } from "react";
import PixelNinja from "./pixel/PixelNinja";
import PixelStyles from "./pixel/PixelStyles";
import { useSettings } from "./useSettings";
import { useCustomParade } from "./parade/store";
import CustomAmbientParade from "./parade/CustomAmbientParade";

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

/** A manga-style speech bubble that pops above a character on click. */
function Bubble({ text }: { text: string }) {
  return (
    <div className="parade-bubble pointer-events-none absolute bottom-full left-1/2 z-10 mb-5 -translate-x-1/2">
      {/* main bubble body */}
      <div
        className="relative whitespace-nowrap rounded-2xl border-[3px] border-[#111] bg-white px-5 py-3"
        style={{
          fontFamily: "var(--font-bangers), 'Impact', 'Arial Black', sans-serif",
          fontSize: "15px",
          letterSpacing: "0.08em",
          color: "#111",
          boxShadow: "4px 4px 0 rgba(0,0,0,0.3)",
        }}
      >
        {text}
      </div>
      {/* manga-style tail */}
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

type Actor = {
  line?: string; // its own dialogue, shown when THIS actor is hovered
  heart?: "always" | "hover"; // floating heart (lovestruck)
  heartClass?: string;
  node: (hovered: boolean) => React.ReactNode; // the sprite (may react to hover)
};

type Scene = {
  id: string;
  dur: number; // seconds to cross the screen
  gap: string; // spacing between actors
  actors: Actor[];
};

/**
 * A single lane at the bottom of the page. One little scene walks fully across,
 * exits, and only THEN does the next enter — a beat behind. Hover any character
 * to halt the group and hear that character's own line; each actor speaks for
 * itself.
 */
const SCENES: Scene[] = [
  {
    id: "naruto-stroll",
    dur: 8,
    gap: "gap-6",
    actors: [
      {
        line: "Dattebayo!",
        node: () => (
          <span className="p-still inline-block">
            <PixelNinja id="narutostroll" scale={4} anim="calm" />
          </span>
        ),
      },
    ],
  },
  {
    id: "sasuke-chase",
    dur: 6,
    gap: "gap-6",
    actors: [
      {
        line: "Let me go — I need to train!",
        node: () => <PixelNinja id="sasuke" scale={4} anim="energetic" active />,
      },
      {
        line: "Sasuke-kun! Wait for me!",
        heart: "always",
        node: () => <PixelNinja id="sakura" scale={4} anim="energetic" active />,
      },
      {
        line: "Back off, Forehead — he's mine!",
        heart: "always",
        node: () => <PixelNinja id="ino" scale={4} anim="energetic" active />,
      },
    ],
  },
  {
    id: "kakashi-pakkun",
    dur: 9,
    gap: "gap-2",
    actors: [
      {
        line: "Sorry I'm late — got lost on the path of life.",
        node: (h) => (
          <span
            className="inline-block origin-bottom transition-transform duration-300"
            style={{ transform: h ? "rotate(-7deg)" : "none" }}
          >
            <PixelNinja id="kakashi" scale={4} anim="sway" />
          </span>
        ),
      },
      {
        line: "Yo. The name's Pakkun.",
        heart: "hover",
        heartClass: "-top-3",
        node: (h) => <PixelNinja id="pakkun" scale={4} anim="energetic" active={h} />,
      },
    ],
  },
  {
    id: "jiraiya-research",
    dur: 6.5,
    gap: "gap-5",
    actors: [
      {
        line: "Tee-hee~ is he still watching?",
        node: () => <PixelNinja id="girla" scale={4} anim="shy" active />,
      },
      {
        line: "That old man is following us again…",
        node: () => <PixelNinja id="girlb" scale={4} anim="shy" active />,
      },
      {
        line: "Wait up, ladies! Purely for research!",
        heart: "always",
        node: () => <PixelNinja id="jiraiya" scale={4} anim="bold" active />,
      },
    ],
  },
];

export default function PixelParade() {
  const [settings] = useSettings();
  const custom = useCustomParade();
  const [i, setI] = useState(0);
  // index of the hovered actor within the current scene (null = none)
  const [hovered, setHovered] = useState<number | null>(null);
  const scene = SCENES[i];
  const stopped = hovered !== null; // the group halts while any actor is hovered

  // when a walker finishes crossing, send in the next one a beat later
  const onCross = (e: React.AnimationEvent) => {
    if (e.target !== e.currentTarget) return; // ignore bubbling sprite loops
    window.setTimeout(() => {
      setHovered(null);
      setI((n) => (n + 1) % SCENES.length);
    }, 850);
  };

  // the wandering "Village Life" sprites can be switched off in Settings
  if (!settings.villageLife) return null;

  // once the user summons their own parade on /parade, it marches here instead
  if (custom) return <CustomAmbientParade parade={custom} />;

  return (
    <div
      className="parade pointer-events-none fixed inset-x-0 bottom-0 z-20 h-48 overflow-x-clip overflow-y-visible"
      aria-hidden
    >
      <PixelStyles />
      <style>{`
        @keyframes parade-ltr {
          from { transform: translateX(-360px); }
          to { transform: translateX(100vw); }
        }
        @keyframes parade-rtl {
          from { transform: translateX(100vw); }
          to { transform: translateX(-360px); }
        }
        /* keep Naruto's hands clasped behind his head */
        .p-still .px-armL, .p-still .px-armR { animation: none !important; }
        @keyframes parade-heart {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.9; }
          50% { transform: translateY(-5px) scale(1.15); opacity: 1; }
        }
        @keyframes bubble-pop {
          0% { transform: translateX(-50%) scale(0) rotate(-8deg); opacity: 0; }
          50% { transform: translateX(-50%) scale(1.2) rotate(3deg); opacity: 1; }
          70% { transform: translateX(-50%) scale(0.92) rotate(-1deg); opacity: 1; }
          100% { transform: translateX(-50%) scale(1) rotate(0deg); opacity: 1; }
        }
        .parade-bubble { animation: bubble-pop 0.35s cubic-bezier(.2,1.4,.4,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .parade { display: none; }
        }
      `}</style>

      <div
        key={i}
        className="pointer-events-auto absolute bottom-1 left-0"
        style={{
          animation: `${i % 2 === 0 ? "parade-ltr" : "parade-rtl"} ${scene.dur}s linear both`,
          animationPlayState: stopped ? "paused" : "running",
          willChange: "transform",
        }}
        onAnimationEnd={onCross}
        onMouseLeave={() => setHovered(null)}
      >
        <div className={`flex items-end ${scene.gap}`}>
          {scene.actors.map((actor, idx) => {
            const isHovered = hovered === idx;
            const showHeart =
              actor.heart === "always" || (actor.heart === "hover" && isHovered);
            return (
              <span
                key={idx}
                className="relative inline-block cursor-pointer"
                onMouseEnter={() => setHovered(idx)}
              >
                {actor.node(isHovered)}
                {showHeart && <Heart className={actor.heartClass ?? "-top-4"} />}
                {isHovered && actor.line && <Bubble text={actor.line} />}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
