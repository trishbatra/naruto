import { ROSTER_FIGHTERS, type Fighter } from "@/components/pixel/fighters";
import type { Cell } from "./types";

export const GRID = 9;
export const GAME_MS = 30_000;
/** How often the spawner runs. */
export const SPAWN_MS = 620;
/** How long a pop-up lingers before it ducks back down. */
export const POP_MS = 1050;
/** Chance a fresh pop-up is the *real* ninja (a trap) rather than a clone. */
export const REAL_CHANCE = 0.18;
/** Missing the real ninja costs this many points (never below zero). */
export const PENALTY = 3;

export const CLONES_HS_KEY = "clones";

/** An all-empty grid. */
export function emptyGrid(): Cell[] {
  return Array.from({ length: GRID }, (_, index) => ({
    index,
    kind: "empty" as const,
    fighter: null,
    spawnedAt: 0,
    hit: false,
  }));
}

function randomFighter(): Fighter {
  return ROSTER_FIGHTERS[Math.floor(Math.random() * ROSTER_FIGHTERS.length)];
}

/**
 * Advance the grid one spawn tick: expire any pop-ups older than POP_MS, then
 * fill 1–2 random empty cells with a new clone (occasionally the real ninja).
 * Pure — returns a fresh array.
 */
export function spawnTick(cells: Cell[], now: number): Cell[] {
  const next = cells.map((c) =>
    c.kind !== "empty" && (c.hit || now - c.spawnedAt >= POP_MS)
      ? { ...c, kind: "empty" as const, fighter: null, hit: false }
      : c
  );

  const empties = next.filter((c) => c.kind === "empty").map((c) => c.index);
  if (empties.length === 0) return next;

  const spawnCount = Math.min(empties.length, 1 + Math.floor(Math.random() * 2));
  // Shuffle-pick `spawnCount` distinct empty cells.
  for (let i = 0; i < spawnCount; i++) {
    const pick = empties.splice(Math.floor(Math.random() * empties.length), 1)[0];
    const isReal = Math.random() < REAL_CHANCE;
    next[pick] = {
      index: pick,
      kind: isReal ? "real" : "clone",
      fighter: randomFighter(),
      spawnedAt: now,
      hit: false,
    };
  }
  return next;
}

/** Points a single clone smash is worth given the current (pre-hit) combo. */
export function smashPoints(combo: number): number {
  return 1 + Math.floor(combo / 4); // every 4-combo adds +1 per hit
}
