import type { Fighter } from "@/components/pixel/fighters";

export type RamenStatus = "select" | "countdown" | "eating" | "done";

export type RamenResult = "win" | "lose" | "tie";

export type RamenSide = {
  fighter: Fighter;
  /** Completed bowls — the thing you're actually racing on. */
  bowls: number;
  /** Slurps toward the *current* bowl (0..SLURPS_PER_BOWL). */
  slurps: number;
  /** Total slurps this run (for stats / bowl fill = bowls*per + slurps). */
  totalSlurps: number;
};

/** Everything the UI needs to render the masher. Returned by `useRamen`. */
export type RamenState = {
  status: RamenStatus;
  /** All curated shinobi to pick your eater from. */
  roster: Fighter[];
  you: RamenSide | null;
  rival: RamenSide | null;
  /** Whole seconds shown during the countdown (3,2,1) — 0 when not counting. */
  countdown: number;
  /** Milliseconds left in the eating phase. */
  timeLeftMs: number;
  /** Total race length in ms (for a progress bar). */
  durationMs: number;
  slurpsPerBowl: number;
  /** Current click combo (rapid clicks raise it; a pause resets it). */
  combo: number;
  /** Highest combo reached this run. */
  comboPeak: number;
  /** performance.now() timestamp of the last slurp — a signal for animations. */
  lastSlurpAt: number;
  result: RamenResult | null;
  /** Best bowl count ever eaten in a single run. */
  highScore: number;

  // ---- actions ----
  /** Pick your eater and kick off the 3-2-1 countdown. */
  choose: (fighterId: string) => void;
  /** Register one slurp (a tap/click). No-op unless status is "eating". */
  slurp: () => void;
  /** Back to the eater-select screen. */
  restart: () => void;
};
