"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { playImpact, playWhoosh, playJutsu, playChidori, playSharingan } from "./sound";

type Point = { x: number; y: number };

type FlyingRasengan = {
  id: number;
  from: Point;
  to: Point;
  size: number;
  type: "rasengan";
  onHit?: () => void;
};

type Impact = { id: number; x: number; y: number; type: "rasengan" | "chidori" };

type RasenganContextValue = {
  /** Launch a click animation based on user preference to the given element. onHit fires on impact. */
  launchAt: (el: HTMLElement, onHit?: () => void) => void;
};

const RasenganContext = createContext<RasenganContextValue | null>(null);

export function useRasengan() {
  const ctx = useContext(RasenganContext);
  if (!ctx) throw new Error("useRasengan must be used inside <RasenganProvider>");
  return ctx;
}

let nextId = 1;

/** Pick a launch point just off a random screen edge, biased to the sides. */
function randomEdgePoint(): Point {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const roll = Math.random();
  if (roll < 0.4) return { x: -80, y: Math.random() * h * 0.8 + h * 0.1 };
  if (roll < 0.8) return { x: w + 80, y: Math.random() * h * 0.8 + h * 0.1 };
  return { x: Math.random() * w * 0.8 + w * 0.1, y: -80 };
}

/** Generate a jagged lightning path from the top of the screen down to the target coordinates */
function generateLightningPath(fromX: number, toX: number, toY: number): string {
  const segments = 6;
  const points: Point[] = [];
  points.push({ x: fromX, y: 0 });

  for (let i = 1; i < segments; i++) {
    const progress = i / segments;
    const targetY = toY * progress;
    const baseX = fromX + (toX - fromX) * progress;
    // Add jagged horizontal noise
    const noiseX = (Math.random() - 0.5) * 28;
    points.push({ x: baseX + noiseX, y: targetY });
  }

  points.push({ x: toX, y: toY });
  return points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
}

function SharinganEye() {
  return (
    <svg
      width="130"
      height="130"
      viewBox="0 0 100 100"
      className="sharingan-eye"
    >
      {/* Red Iris */}
      <circle cx="50" cy="50" r="45" fill="#ef4444" stroke="#000" strokeWidth="4" />
      {/* Tomoe ring */}
      <circle cx="50" cy="50" r="27" fill="none" stroke="#000" strokeWidth="1.5" opacity="0.4" />
      {/* Pupil */}
      <circle cx="50" cy="50" r="10" fill="#000" />
      {/* Tomoe 1 */}
      <g transform="rotate(0 50 50)">
        <path
          d="M 50 19 A 4 4 0 1 0 46 23 C 42 23 39 26 38 29 C 42 27 46 26 49 27 A 4 4 0 0 0 50 19"
          fill="#000"
        />
      </g>
      {/* Tomoe 2 */}
      <g transform="rotate(120 50 50)">
        <path
          d="M 50 19 A 4 4 0 1 0 46 23 C 42 23 39 26 38 29 C 42 27 46 26 49 27 A 4 4 0 0 0 50 19"
          fill="#000"
        />
      </g>
      {/* Tomoe 3 */}
      <g transform="rotate(240 50 50)">
        <path
          d="M 50 19 A 4 4 0 1 0 46 23 C 42 23 39 26 38 29 C 42 27 46 26 49 27 A 4 4 0 0 0 50 19"
          fill="#000"
        />
      </g>
    </svg>
  );
}

export default function RasenganProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [flying, setFlying] = useState<FlyingRasengan[]>([]);
  const [impacts, setImpacts] = useState<Impact[]>([]);
  const [sharinganActive, setSharinganActive] = useState(false);
  const [lightning, setLightning] = useState<{ path: string } | null>(null);

  // stable across renders so callbacks fire once
  const firedRef = useRef<Set<number>>(new Set());

  const handleArrival = useCallback((r: FlyingRasengan) => {
    if (firedRef.current.has(r.id)) return;
    firedRef.current.add(r.id);
    setFlying((f) => f.filter((x) => x.id !== r.id));
    const impactId = nextId++;
    setImpacts((arr) => [...arr, { id: impactId, x: r.to.x, y: r.to.y, type: "rasengan" }]);
    playImpact();

    // brief whole-screen shake for punch (keyframe in globals.css)
    if (typeof document !== "undefined") {
      const b = document.body;
      b.classList.remove("shake");
      void b.offsetWidth;
      b.classList.add("shake");
      window.setTimeout(() => b.classList.remove("shake"), 420);
    }
    r.onHit?.();
    window.setTimeout(() => {
      setImpacts((arr) => arr.filter((x) => x.id !== impactId));
    }, 500);
  }, []);

  const launchAt = useCallback(
    (el: HTMLElement, onHit?: () => void) => {
      // Synchronous non-reactive localStorage read to ensure zero input lag
      let animType: "rasengan" | "chidori" | "sharingan" = "rasengan";
      if (typeof window !== "undefined") {
        try {
          const raw = window.localStorage.getItem("naruto:settings");
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.clickEffect) {
              animType = parsed.clickEffect;
            }
          }
        } catch {}
      }

      const rect = el.getBoundingClientRect();
      const toX = rect.left + rect.width / 2;
      const toY = rect.top + rect.height / 2;

      // 1. Sharingan Overlay animation
      if (animType === "sharingan") {
        setSharinganActive(true);
        playSharingan();

        // trigger genjutsu hit mid-animation
        window.setTimeout(() => {
          if (typeof document !== "undefined") {
            const b = document.body;
            b.classList.remove("shake");
            void b.offsetWidth;
            b.classList.add("shake");
            window.setTimeout(() => b.classList.remove("shake"), 420);
          }
          onHit?.();
        }, 700);

        window.setTimeout(() => {
          setSharinganActive(false);
        }, 1300);

        return;
      }

      // 2. Chidori Lightning Bolt Strike animation
      if (animType === "chidori") {
        playChidori();
        const startX = toX + (Math.random() - 0.5) * 70;

        // Flicker 1
        setLightning({ path: generateLightningPath(startX, toX, toY) });

        // Flicker 2
        window.setTimeout(() => {
          setLightning({ path: generateLightningPath(startX, toX, toY) });
        }, 60);

        // Flicker 3 + Hit Impact
        window.setTimeout(() => {
          setLightning({ path: generateLightningPath(startX, toX, toY) });

          const impactId = nextId++;
          setImpacts((arr) => [...arr, { id: impactId, x: toX, y: toY, type: "chidori" }]);

          if (typeof document !== "undefined") {
            const b = document.body;
            b.classList.remove("shake");
            void b.offsetWidth;
            b.classList.add("shake");
            window.setTimeout(() => b.classList.remove("shake"), 420);
          }
          onHit?.();

          window.setTimeout(() => {
            setImpacts((arr) => arr.filter((x) => x.id !== impactId));
          }, 500);
        }, 120);

        // Flicker 4
        window.setTimeout(() => {
          setLightning({ path: generateLightningPath(startX, toX, toY) });
        }, 180);

        // Clear lightning path
        window.setTimeout(() => {
          setLightning(null);
        }, 240);

        return;
      }

      // 3. Original Rasengan projectile animation (completely untouched/restored)
      const from = randomEdgePoint();
      const to = { x: toX, y: toY };
      const id = nextId++;
      const r: FlyingRasengan = { id, from, to, size: 56, type: "rasengan", onHit };
      setFlying((f) => [...f, r]);
      playWhoosh();

      window.setTimeout(() => handleArrival(r), 900);
    },
    [handleArrival]
  );

  return (
    <RasenganContext.Provider value={{ launchAt }}>
      {children}

      {/* overlay layer */}
      <div className="pointer-events-none fixed inset-0 z-[999]">
        {/* projectile animations */}
        <AnimatePresence>
          {flying.map((r) => (
            <motion.div
              key={r.id}
              className="absolute"
              style={{ width: r.size, height: r.size, marginLeft: -r.size / 2, marginTop: -r.size / 2 }}
              initial={{ x: r.from.x, y: r.from.y, scale: 0.4, opacity: 0.4 }}
              animate={{ x: r.to.x, y: r.to.y, scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.5, 0, 0.9, 0.4] }}
              onAnimationComplete={() => handleArrival(r)}
            >
              <div className="rasengan-ball relative h-full w-full" />
              <div className="absolute inset-[-40%] -z-10 rounded-full bg-chakra/20 blur-xl" />
            </motion.div>
          ))}
        </AnimatePresence>

        {/* impact bursts */}
        {impacts.map((imp) => (
          <div
            key={imp.id}
            className="absolute h-24 w-24"
            style={{ left: imp.x - 48, top: imp.y - 48 }}
          >
            <div
              className="impact-ring"
              style={{
                borderColor: imp.type === "chidori" ? "rgba(125,211,252,0.95)" : "rgba(191,234,255,0.95)",
              }}
            />
            <div
              className="impact-ring"
              style={{
                animationDelay: "0.08s",
                borderColor: imp.type === "chidori" ? "rgba(56,189,248,0.9)" : "rgba(255,122,26,0.9)",
              }}
            />
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full"
                style={{
                  backgroundColor: imp.type === "chidori" ? "#38bdf8" : "#4dc3ff",
                }}
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{
                  x: Math.cos((i / 6) * Math.PI * 2) * 52,
                  y: Math.sin((i / 6) * Math.PI * 2) * 52,
                  opacity: 0,
                  scale: 0.4,
                }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              />
            ))}
          </div>
        ))}

        {/* Lightning strike SVG */}
        {lightning && (
          <svg className="absolute inset-0 h-full w-full">
            <path
              d={lightning.path}
              stroke="#fff"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="drop-shadow-[0_0_12px_rgba(56,189,248,0.9)]"
            />
            <path
              d={lightning.path}
              stroke="#7dd3fc"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}

        {/* Sharingan Genjutsu Screen Overlay */}
        <AnimatePresence>
          {sharinganActive && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[1000] flex items-center justify-center bg-red-950/30 backdrop-blur-[1px]"
            >
              {/* Red vignette flash */}
              <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_120px_rgba(239,68,68,0.85)] animate-pulse" />

              {/* Two big Sharingan eyes */}
              <div className="flex gap-16 md:gap-32">
                {/* Left Eye */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: [0, 1.25, 1], rotate: 540 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                >
                  <SharinganEye />
                </motion.div>

                {/* Right Eye */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: [0, 1.25, 1], rotate: 540 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                >
                  <SharinganEye />
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </RasenganContext.Provider>
  );
}
