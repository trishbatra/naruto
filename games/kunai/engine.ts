import type { HitKind, Target } from "./types";

export const START_LIVES = 3;
export const KUNAI_HS_KEY = "kunai";

/** Ring travel time at round 1, and how much faster it gets each round. */
export const BASE_CLOSE_MS = 2200;
export const MIN_CLOSE_MS = 900;
export const CLOSE_STEP_MS = 90;

/** How long the result reveal lingers before the next ring arms. */
export const RESULT_MS = 700;

/** Ms the ring takes to close on a given round (floored at MIN_CLOSE_MS). */
export function closeMs(round: number): number {
  return Math.max(MIN_CLOSE_MS, BASE_CLOSE_MS - (round - 1) * CLOSE_STEP_MS);
}

/**
 * A gold zone somewhere in the back half of the ring's travel (so the player has
 * time to read it). It narrows as the round climbs, and the perfect sub-window
 * shrinks with it.
 */
export function makeTarget(round: number): Target {
  const half = Math.max(0.05, 0.13 - round * 0.004); // good-zone half-width
  const perfect = Math.max(0.018, half * 0.35);
  // Centre lands between 0.55 and 0.9 of the travel.
  const center = 0.55 + Math.random() * 0.35;
  return {
    start: center - half,
    end: Math.min(0.999, center + half),
    center,
    perfect,
  };
}

/** Judge a throw at `progress` against the gold zone. */
export function judgeTap(progress: number, target: Target): HitKind {
  if (Math.abs(progress - target.center) <= target.perfect) return "perfect";
  if (progress >= target.start && progress <= target.end) return "good";
  return "miss";
}

/** Points for a throw, rewarding precision and streak momentum. */
export function points(kind: HitKind, streak: number): number {
  if (kind === "miss") return 0;
  const base = kind === "perfect" ? 100 : 50;
  const bonus = Math.min(streak, 10) * 10; // streak momentum, capped
  return base + bonus;
}
