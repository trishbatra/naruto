/**
 * SSR-safe high-score persistence for the mini-games.
 *
 * Everything is namespaced under `naruto:hs:<key>` in localStorage. All reads
 * and writes are guarded for the server (where `window` is undefined) and for
 * private-mode / disabled-storage exceptions, so callers never have to worry.
 */

const PREFIX = "naruto:hs:";

function canUseStorage(): boolean {
  return typeof window !== "undefined" && !!window.localStorage;
}

/** Read a numeric high score. Returns 0 when unset or unavailable. */
export function loadHighScore(key: string): number {
  if (!canUseStorage()) return 0;
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    const n = raw == null ? 0 : Number(raw);
    return Number.isFinite(n) ? n : 0;
  } catch {
    return 0;
  }
}

/**
 * Persist `value` as the new high score for `key` **only if it beats the stored
 * one**. Returns the resulting best (either the new value or the old one), so
 * callers can update their state in a single line.
 */
export function saveHighScore(key: string, value: number): number {
  const best = loadHighScore(key);
  if (value <= best) return best;
  if (canUseStorage()) {
    try {
      window.localStorage.setItem(PREFIX + key, String(value));
    } catch {
      /* storage full / blocked — the run just isn't recorded */
    }
  }
  return value;
}
