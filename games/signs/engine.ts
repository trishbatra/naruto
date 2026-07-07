import type { Seal } from "./types";

/**
 * The twelve zodiac hand seals, in the traditional order. Every jutsu in the
 * series is woven from some sequence of these.
 */
export const SEALS: Seal[] = [
  { id: "rat", kanji: "子", romaji: "Ne" },
  { id: "ox", kanji: "丑", romaji: "Ushi" },
  { id: "tiger", kanji: "寅", romaji: "Tora" },
  { id: "hare", kanji: "卯", romaji: "U" },
  { id: "dragon", kanji: "辰", romaji: "Tatsu" },
  { id: "snake", kanji: "巳", romaji: "Mi" },
  { id: "horse", kanji: "午", romaji: "Uma" },
  { id: "ram", kanji: "未", romaji: "Hitsuji" },
  { id: "monkey", kanji: "申", romaji: "Saru" },
  { id: "bird", kanji: "酉", romaji: "Tori" },
  { id: "dog", kanji: "戌", romaji: "Inu" },
  { id: "boar", kanji: "亥", romaji: "I" },
];

/** How long each seal stays lit during playback, and the gap between them. */
export const SHOW_MS = 560;
export const GAP_MS = 220;
/** Beat before playback begins, so the round feels deliberate. */
export const LEAD_MS = 500;

export const SIGNS_HS_KEY = "signs";

/** A random seal from the full set. */
export function randomSeal(): Seal {
  return SEALS[Math.floor(Math.random() * SEALS.length)];
}

/** Append one random seal to the sequence, returning a fresh array. */
export function growSequence(seq: Seal[]): Seal[] {
  return [...seq, randomSeal()];
}

/** Is `sealId` the correct next seal at `index` in `seq`? */
export function checkPress(seq: Seal[], index: number, sealId: string): boolean {
  return seq[index]?.id === sealId;
}
