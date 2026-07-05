"use client";

import { useEffect, useState } from "react";
import { isMuted, setMuted } from "./rasengan/sound";

const LINKS = [
  { kanji: "START", label: "Home", href: "/#home" },
  { kanji: "NINJA", label: "Shinobi", href: "/shinobi" },
  { kanji: "SUMMON", label: "Parade", href: "/parade" },
  { kanji: "PLAY", label: "Games", href: "/games" },
  { kanji: "VILLAGE", label: "Villages", href: "/#villages" },
  { kanji: "JUTSU", label: "Jutsu", href: "/#jutsu" },
  { kanji: "WAY", label: "Wisdom", href: "/#wisdom" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mute, setMute] = useState(false);

  useEffect(() => {
    const syncMute = () => setMute(isMuted());
    syncMute();
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMute = () => {
    const next = !mute;
    setMute(next);
    setMuted(next);
  };

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        scrolled
          ? "border-gold-dim/20 bg-[#0c0906]/90 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a href="#home" className="group flex items-center gap-3">
          <span className="hanko h-9 w-9 text-xs transition-transform duration-500 group-hover:-rotate-6 flex items-center justify-center">
            NIN
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-semibold tracking-[0.3em] text-foreground">
              NARUTO
            </span>
            <span className="font-kanji mt-1 text-[8px] tracking-[0.3em] text-gold/70">
              NARUTO
            </span>
          </span>
        </a>

        <div className="flex items-center gap-3.5 sm:gap-6">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group flex items-baseline gap-1.5 text-[11px] font-medium uppercase tracking-[0.25em] text-foreground/60 transition-colors hover:text-foreground"
            >
              <span className="font-kanji text-[10px] text-vermillion-bright/70 transition-colors group-hover:text-vermillion-bright">
                {link.kanji}
              </span>
              <span className="hidden sm:inline">{link.label}</span>
              <span className="block h-px max-w-0 bg-vermillion-bright transition-all duration-300 group-hover:max-w-full" />
            </a>
          ))}

          <button
            type="button"
            onClick={toggleMute}
            aria-label={mute ? "Unmute" : "Mute"}
            aria-pressed={mute}
            className="grid h-8 w-8 place-items-center rounded-full border border-gold-dim/30 text-foreground/60 transition-colors hover:border-vermillion-bright hover:text-vermillion-bright"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none" />
              {mute ? (
                <path d="M17 9l5 5m0-5l-5 5" />
              ) : (
                <>
                  <path d="M16.5 8.5a5 5 0 0 1 0 7" />
                  <path d="M19 6a8 8 0 0 1 0 12" />
                </>
              )}
            </svg>
          </button>

          <a
            href="/settings"
            aria-label="Settings"
            className="group grid h-8 w-8 place-items-center rounded-full border border-gold-dim/30 text-foreground/60 transition-colors hover:border-vermillion-bright hover:text-vermillion-bright"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-500 group-hover:rotate-90" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </a>
        </div>
      </div>
    </nav>
  );
}
