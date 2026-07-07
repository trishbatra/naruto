"use client";

import { useEffect, useRef, useState } from "react";
import { useSettings } from "@/components/useSettings";
import { THEMES, getTheme } from "./themes";
import CharacterMon from "./CharacterMon";

/**
 * Compact navbar control to re-skin the shrine from any page. The trigger wears
 * the active character's mon (in the live accent); the dropdown is the full
 * roster as tiny swatched chips.
 */
export default function ThemeSwitcher() {
  const [settings, set] = useSettings();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = getTheme(settings.theme);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Theme: ${current.name}. Change theme`}
        title={`Theme — ${current.name}`}
        className="grid h-8 w-8 place-items-center rounded-full border border-gold-dim/30 text-vermillion-bright transition-colors hover:border-vermillion-bright"
      >
        <CharacterMon theme={current} className="h-5 w-5" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-11 z-50 w-64 origin-top-right rounded-xl border border-gold-dim/25 bg-[#0c0906]/95 p-3 shadow-2xl backdrop-blur-md"
        >
          <p className="mb-2 px-1 font-kanji text-[10px] tracking-[0.3em] text-foreground/40">
            忍 · CHOOSE YOUR SHINOBI
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {THEMES.map((theme) => {
              const active = settings.theme === theme.id;
              return (
                <button
                  key={theme.id}
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    set("theme", theme.id);
                    setOpen(false);
                  }}
                  className="flex items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-colors"
                  style={{
                    background: active ? `${theme.accent}22` : "rgba(255,255,255,0.02)",
                    borderColor: active ? theme.accent : "rgba(255,255,255,0.06)",
                  }}
                >
                  <span
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-md"
                    style={{ color: theme.accent, background: theme.bg }}
                  >
                    <CharacterMon theme={theme} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[11px] font-semibold text-foreground">
                      {theme.name}
                    </span>
                    <span className="flex gap-0.5">
                      {theme.swatches.slice(1).map((c, i) => (
                        <span key={i} className="h-1.5 w-3 rounded-[2px]" style={{ background: c }} />
                      ))}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <a
            href="/settings"
            className="mt-2 block rounded-lg px-2 py-1.5 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground/50 transition-colors hover:text-vermillion-bright"
          >
            Full theme gallery →
          </a>
        </div>
      )}
    </div>
  );
}
