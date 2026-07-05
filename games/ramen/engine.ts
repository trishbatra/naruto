import type { RamenResult, RamenSide } from "./types";

export const RACE_MS = 10_000;
export const COUNTDOWN_FROM = 3;
export const SLURPS_PER_BOWL = 10;

/** Combo: clicks landing within this gap keep the combo climbing. */
export const COMBO_WINDOW_MS = 350;
export const COMBO_MAX = 20;

/**
 * Rival difficulty: expected slurps per second. Naruto-tier appetite is fast
 * but beatable by a determined masher (~7-8 clicks/sec).
 */
export const RIVAL_SLURPS_PER_SEC = 6.2;
export const RIVAL_JITTER = 0.4; // ± fraction of the interval, keeps it lively

/** A fresh side at the start of a run. */
export function makeSide(fighter: RamenSide["fighter"]): RamenSide {
  return { fighter, bowls: 0, slurps: 0, totalSlurps: 0 };
}

/** Add `n` slurps to a side, rolling completed bowls over. Returns a new side. */
export function addSlurps(side: RamenSide, n: number): RamenSide {
  const total = side.totalSlurps + n;
  return {
    ...side,
    totalSlurps: total,
    bowls: Math.floor(total / SLURPS_PER_BOWL),
    slurps: total % SLURPS_PER_BOWL,
  };
}

/**
 * How much a single click is worth given the current combo. Base 1, ramping to
 * a small bonus at high combo so mashing *fast* visibly pays off.
 */
export function slurpValue(combo: number): number {
  if (combo >= 15) return 2;
  if (combo >= 8) return 1; // combos mainly drive juice; keep scoring fair
  return 1;
}

/** Next combo value given the gap since the previous click. */
export function nextCombo(combo: number, gapMs: number): number {
  if (gapMs > COMBO_WINDOW_MS) return 1;
  return Math.min(COMBO_MAX, combo + 1);
}

/** Randomised interval (ms) until the rival's next slurp. */
export function rivalInterval(): number {
  const base = 1000 / RIVAL_SLURPS_PER_SEC;
  const jitter = base * RIVAL_JITTER;
  return base - jitter + Math.random() * (2 * jitter);
}

export function judge(you: RamenSide, rival: RamenSide): RamenResult {
  if (you.totalSlurps > rival.totalSlurps) return "win";
  if (you.totalSlurps < rival.totalSlurps) return "lose";
  return "tie";
}

export const RAMEN_HS_KEY = "ramen";
