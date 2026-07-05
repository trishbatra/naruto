"use client";

import { useEffect, useState } from "react";
import { AnimStyle } from "../pixel/roster";

/**
 * The custom parade the user summons on /parade is persisted here and then
 * played by the ambient <PixelParade> on every page. Mirrors useSettings: one
 * localStorage key, a same-tab custom event, and the cross-tab `storage` event
 * so summoning updates the marching sprites everywhere at once.
 */

export type ParadeActor = {
  charId: string;
  name: string;
  line: string;
  heart: boolean;
  /** optional pixel prop the character carries (ramen, note, …) */
  prop?: string;
  team: string;
  village: string;
  accent: string;
  anim: AnimStyle;
};

export type ParadeScene = {
  id: string;
  caption: string;
  actors: ParadeActor[];
};

export type CustomParade = {
  title: string;
  intro: string;
  scenes: ParadeScene[];
};

const KEY = "naruto:parade";
const EVENT = "naruto:parade-change";

export function saveCustomParade(parade: CustomParade) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(parade));
  } catch {
    /* ignore write failures (private mode, quota, …) */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function clearCustomParade() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(EVENT));
}

function read(): CustomParade | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CustomParade;
    return parsed?.scenes?.length ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Read the saved parade. Starts null (matches SSR + first client render to
 * avoid hydration mismatch), then hydrates from storage right after mount and
 * stays in sync with saves/clears from this or other tabs.
 */
export function useCustomParade(): CustomParade | null {
  const [parade, setParade] = useState<CustomParade | null>(null);

  useEffect(() => {
    setParade(read());
    const sync = () => setParade(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return parade;
}
