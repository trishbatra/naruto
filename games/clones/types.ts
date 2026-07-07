import type { Fighter } from "@/components/pixel/fighters";

/**
 * Shadow Clone Smash — a whack-a-mole. Shadow clones pop up across a 3×3 grid;
 * smash them before they vanish. But one pop-up is the *real* ninja — hit them
 * and your combo breaks.
 */

export type ClonesStatus = "idle" | "playing" | "done";

export type CellKind = "empty" | "clone" | "real";

export type Cell = {
  index: number;
  kind: CellKind;
  /** The shinobi shown in this cell (null when empty). */
  fighter: Fighter | null;
  /** performance.now() when this pop-up appeared (drives the vanish timer). */
  spawnedAt: number;
  /** Set true the moment it's smashed, so the UI can play a burst then clear. */
  hit: boolean;
};

/** Everything the UI needs. Returned by `useClones`. */
export type ClonesState = {
  status: ClonesStatus;
  /** Fixed grid of cells (length GRID). */
  cells: Cell[];
  score: number;
  /** Current smash combo (consecutive clones without a miss). */
  combo: number;
  comboPeak: number;
  timeLeftMs: number;
  durationMs: number;
  /** performance.now() of the last successful smash — an animation signal. */
  lastHitAt: number;
  /** Set briefly when the real ninja is struck (drives the penalty flash). */
  penaltyAt: number;
  best: number;

  // ---- actions ----
  /** Start a fresh 30-second run. */
  start: () => void;
  /** Smash the pop-up in a cell. No-op on empty cells / when not playing. */
  smash: (index: number) => void;
  /** Back to the idle title. */
  restart: () => void;
};
