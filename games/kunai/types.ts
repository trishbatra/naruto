/**
 * Kunai Reaction — a reaction-timing game. A ring closes from the outside toward
 * a bullseye; tap the instant it crosses the gold zone. Perfect throws build a
 * streak; three misses and you're out.
 */

export type KunaiStatus = "idle" | "arming" | "result" | "gameover";

export type HitKind = "perfect" | "good" | "miss";

/** The gold "hit" window for a round, as a fraction of the ring's travel (0..1). */
export type Target = {
  /** Start of the good zone (0..1). */
  start: number;
  /** End of the good zone (0..1). */
  end: number;
  /** Centre — the perfect instant. */
  center: number;
  /** Half-width of the perfect sub-window. */
  perfect: number;
};

/** Everything the UI needs. Returned by `useKunai`. */
export type KunaiState = {
  status: KunaiStatus;
  /** Ring travel progress this round, 0 (wide) → 1 (bullseye). */
  ringProgress: number;
  /** The gold zone bounds for the current round. */
  target: Target;
  /** Result of the last throw (null until the first). */
  lastHit: HitKind | null;
  streak: number;
  bestStreak: number;
  score: number;
  lives: number;
  maxLives: number;
  round: number;
  /** performance.now() of the last throw — an animation signal. */
  lastThrowAt: number;
  best: number;

  // ---- actions ----
  /** Begin a fresh run (resets lives/score, arms the first ring). */
  start: () => void;
  /** Throw the kunai now — judged against the current ring progress. */
  tap: () => void;
  /** Back to the idle title. */
  restart: () => void;
};
