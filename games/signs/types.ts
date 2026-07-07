/**
 * Weave the Signs — a Simon-style hand-seal memory game. Watch a growing
 * sequence of hand seals light up, then weave it back to complete the jutsu.
 */

export type SignsStatus = "idle" | "showing" | "input" | "gameover";

/** One of the twelve zodiac hand seals. */
export type Seal = {
  id: string;
  /** Zodiac kanji shown on the seal button. */
  kanji: string;
  /** Romaji label. */
  romaji: string;
};

/** Everything the UI needs to render the masher. Returned by `useSigns`. */
export type SignsState = {
  status: SignsStatus;
  /** All twelve seals — render these as the button grid. */
  seals: Seal[];
  /** The current target sequence (grows by one each round). */
  sequence: Seal[];
  /** During playback: index of the seal currently lit (-1 = none). */
  showIndex: number;
  /** During input: how many seals the player has correctly entered so far. */
  inputIndex: number;
  /** Round number == current sequence length. */
  round: number;
  /** The seal id the player just pressed correctly (an animation signal). */
  flashId: string | null;
  /** Set briefly on a wrong press (drives the miss shake). */
  wrongId: string | null;
  /** Longest chain ever woven. */
  best: number;

  // ---- actions ----
  /** Begin a fresh run (first sequence of length 1). No-op mid-playback. */
  start: () => void;
  /** Press a seal during the input phase. Ignored otherwise. */
  press: (sealId: string) => void;
  /** Back to the idle title screen. */
  restart: () => void;
};
