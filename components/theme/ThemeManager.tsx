"use client";

import { useEffect } from "react";
import { normalizeTheme } from "./themes";

/**
 * Keeps <html data-theme="…"> in sync with the stored setting after the initial
 * (pre-paint) application done in the layout. Mounted once, near the root.
 *
 * It reads localStorage directly — the same source the pre-paint script uses —
 * rather than useSettings' state, whose first-render value is the default and
 * would briefly stomp the pre-applied theme on hydration (a visible flash).
 *
 * On an actual change it holds `.theme-shift` on <html> for the length of the
 * CSS colour transition, so a theme swap eases in like a jutsu instead of
 * snapping, while ordinary hovers keep their own timings.
 */

const KEY = "naruto:settings";
const EVENT = "naruto:settings-change";

function readTheme(): string {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as { theme?: string }) : null;
    return normalizeTheme(parsed?.theme);
  } catch {
    return normalizeTheme(null);
  }
}

export default function ThemeManager() {
  useEffect(() => {
    const root = document.documentElement;
    let shiftTimer: ReturnType<typeof setTimeout> | undefined;

    const apply = (animate: boolean) => {
      const next = readTheme();
      if (root.dataset.theme === next) return;
      if (animate) {
        root.classList.add("theme-shift");
        clearTimeout(shiftTimer);
        shiftTimer = setTimeout(() => root.classList.remove("theme-shift"), 650);
      }
      root.dataset.theme = next;
    };

    // Reconcile with storage (matches the pre-paint value → usually a no-op).
    apply(false);

    const onChange = () => apply(true);
    window.addEventListener(EVENT, onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener(EVENT, onChange);
      window.removeEventListener("storage", onChange);
      clearTimeout(shiftTimer);
    };
  }, []);

  return null;
}
