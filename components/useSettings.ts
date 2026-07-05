"use client";

import { useEffect, useState } from "react";

/**
 * Tiny persisted settings store. Lives in localStorage and syncs every
 * subscriber in the same tab (via a custom event) and across tabs (via the
 * native `storage` event) so a toggle on /settings takes effect everywhere
 * immediately — the walking "Village Life" sprites, etc.
 */
export type Settings = {
  /** the wandering pixel characters at the bottom of the page ("parade" in code) */
  villageLife: boolean;
};

const KEY = "naruto:settings";
const EVENT = "naruto:settings-change";

const DEFAULTS: Settings = {
  villageLife: true,
};

function read(): Settings {
  if (typeof window === "undefined") return DEFAULTS;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return DEFAULTS;
    return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {
    return DEFAULTS;
  }
}

export function useSettings(): [Settings, <K extends keyof Settings>(key: K, value: Settings[K]) => void] {
  // start from defaults so server and first client render agree (no hydration
  // mismatch); the stored value is applied right after mount.
  const [settings, setSettings] = useState<Settings>(DEFAULTS);

  useEffect(() => {
    setSettings(read());
    const sync = () => setSettings(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const set = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    const next = { ...read(), [key]: value };
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore write failures (private mode, etc.) */
    }
    setSettings(next);
    window.dispatchEvent(new Event(EVENT));
  };

  return [settings, set];
}
