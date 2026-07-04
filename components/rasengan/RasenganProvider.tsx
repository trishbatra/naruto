"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { playImpact, playWhoosh } from "./sound";

type Point = { x: number; y: number };

type FlyingRasengan = {
  id: number;
  from: Point;
  to: Point;
  size: number;
  onHit?: () => void;
};

type Impact = { id: number; x: number; y: number };
type ClickPop = { id: number; x: number; y: number };

type RasenganContextValue = {
  /** Launch a rasengan from a random screen edge to the given element. onHit fires on impact. */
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

export default function RasenganProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [flying, setFlying] = useState<FlyingRasengan[]>([]);
  const [impacts, setImpacts] = useState<Impact[]>([]);
  const [pops, setPops] = useState<ClickPop[]>([]);
  // stable across renders so callbacks fire once
  const firedRef = useRef<Set<number>>(new Set());

  const handleArrival = useCallback((r: FlyingRasengan) => {
    if (firedRef.current.has(r.id)) return;
    firedRef.current.add(r.id);
    setFlying((f) => f.filter((x) => x.id !== r.id));
    const impactId = nextId++;
    setImpacts((arr) => [...arr, { id: impactId, x: r.to.x, y: r.to.y }]);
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
      const rect = el.getBoundingClientRect();
      const to = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      const from = randomEdgePoint();
      const id = nextId++;
      const r: FlyingRasengan = { id, from, to, size: 56, onHit };
      setFlying((f) => [...f, r]);
      playWhoosh();
      // fallback: if the flight animation is throttled (background tab) or
      // interrupted, still deliver the hit so the UI never gets stuck
      window.setTimeout(() => handleArrival(r), 900);
    },
    [handleArrival]
  );

  // Tiny chakra pop on any plain click (buttons handle their own rasengan)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-rasengan-target]")) return;
      const id = nextId++;
      setPops((p) => [...p, { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(
        () => setPops((p) => p.filter((x) => x.id !== id)),
        600
      );
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  return (
    <RasenganContext.Provider value={{ launchAt }}>
      {children}

      {/* overlay layer */}
      <div className="pointer-events-none fixed inset-0 z-[999]">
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
              {/* chakra trail */}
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
            <div className="impact-ring" />
            <div
              className="impact-ring"
              style={{ animationDelay: "0.08s", borderColor: "rgba(255,122,26,0.9)" }}
            />
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-chakra"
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

        {/* small chakra pops for plain clicks */}
        {pops.map((p) => (
          <div
            key={p.id}
            className="absolute h-10 w-10"
            style={{ left: p.x - 20, top: p.y - 20 }}
          >
            <div className="impact-ring" style={{ borderWidth: 2 }} />
            <motion.div
              className="absolute inset-2 rounded-full bg-chakra/50 blur-[2px]"
              initial={{ scale: 0.3, opacity: 0.9 }}
              animate={{ scale: 1.4, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        ))}
      </div>
    </RasenganContext.Provider>
  );
}
