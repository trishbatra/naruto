"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { isMuted, setMuted } from "./rasengan/sound";
import ThemeSwitcher from "./theme/ThemeSwitcher";

const PRIMARY_LINKS = [
  { label: "Home", kanji: "始", href: "/#home" },
  { label: "Shinobi", kanji: "忍", href: "/shinobi" },
  { label: "Games", kanji: "闘", href: "/games" },
];

const EXPLORE_LINKS = [
  { label: "Story", kanji: "巻", href: "/story" },
  { label: "World", kanji: "地", href: "/world" },
  { label: "Maker", kanji: "作", href: "/maker" },
  { label: "Parade", kanji: "召", href: "/parade" },
  { label: "Villages", kanji: "郷", href: "/#villages" },
  { label: "Jutsu", kanji: "術", href: "/#jutsu" },
  { label: "Wisdom", kanji: "道", href: "/#wisdom" },
];

function SealButton({
  href,
  label,
  kanji,
  onClick,
  active = false,
}: {
  href: string;
  label: string;
  kanji: string;
  onClick?: () => void;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group relative flex min-w-0 items-center gap-2 rounded-[12px] border px-3 py-2 transition-colors ${
        active
          ? "border-vermillion-bright bg-vermillion/10 text-foreground"
          : "border-gold-dim/20 bg-black/18 text-foreground/64 hover:border-vermillion-bright/60 hover:text-foreground"
      }`}
    >
      <span
        className={`font-kanji grid h-8 w-8 shrink-0 place-items-center rounded-[8px] border text-sm transition-colors ${
          active
            ? "border-vermillion-bright/70 bg-vermillion/20 text-vermillion-bright"
            : "border-gold-dim/20 bg-[#0c0906] text-vermillion-bright/78 group-hover:border-vermillion-bright/60"
        }`}
      >
        {kanji}
      </span>
      <span className="hidden text-[11px] font-semibold uppercase tracking-[0.18em] sm:inline">
        {label}
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mute, setMute] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);

  useEffect(() => {
    const syncMute = () => setMute(isMuted());
    syncMute();
    const onScroll = () => setScrolled(window.scrollY > 16);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setExploreOpen(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setExploreOpen(false);
  };

  const toggleMute = () => {
    const next = !mute;
    setMute(next);
    setMuted(next);
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto max-w-6xl rounded-[16px] border px-3 py-2.5 transition-all duration-500 ${
          scrolled
            ? "border-gold-dim/22 bg-[#0c0906]/94 shadow-[0_18px_55px_rgba(0,0,0,0.42)] backdrop-blur-md"
            : "border-gold-dim/12 bg-[#0c0906]/72 shadow-[0_10px_34px_rgba(0,0,0,0.22)] backdrop-blur"
        }`}
      >
        <div className="flex items-center gap-3">
          <Link
            href="/#home"
            onClick={closeMenus}
            className="group flex items-center gap-3"
            aria-label="Naruto home"
          >
            <span className="grid h-11 w-11 place-items-center rounded-[12px] border border-gold-dim/25 bg-[#111827] text-vermillion-bright shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)] transition-transform duration-500 group-hover:-rotate-6">
              <span className="font-kanji text-[11px] tracking-[0.12em]">忍</span>
            </span>
            <span className="hidden flex-col leading-none md:flex">
              <span className="font-display text-[1.05rem] font-semibold tracking-[0.34em] text-foreground">
                NARUTO
              </span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.32em] text-gold/52">
                shinobi shrine
              </span>
            </span>
          </Link>

          <div className="hidden flex-1 items-center justify-center lg:flex">
            <div className="flex items-center gap-2 rounded-[16px] border border-gold-dim/15 bg-black/16 p-1.5">
              {PRIMARY_LINKS.map((link) => (
                <SealButton
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  kanji={link.kanji}
                  onClick={closeMenus}
                />
              ))}

              <div
                className="relative"
                onMouseEnter={() => setExploreOpen(true)}
                onMouseLeave={() => setExploreOpen(false)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setExploreOpen(false);
                  }
                }}
              >
                <button
                  type="button"
                  onClick={() => setExploreOpen((v) => !v)}
                  onFocus={() => setExploreOpen(true)}
                  aria-haspopup="menu"
                  aria-expanded={exploreOpen}
                  className={`group flex items-center gap-2 rounded-[12px] border px-3 py-2 transition-colors ${
                    exploreOpen
                      ? "border-vermillion-bright bg-vermillion/10 text-foreground"
                      : "border-gold-dim/20 bg-black/18 text-foreground/64 hover:border-vermillion-bright/60 hover:text-foreground"
                  }`}
                >
                  <span className="font-kanji grid h-8 w-8 place-items-center rounded-[8px] border border-gold-dim/20 bg-[#0c0906] text-sm text-vermillion-bright/78">
                    探
                  </span>
                  <span className="hidden text-[11px] font-semibold uppercase tracking-[0.18em] sm:inline">
                    Explore
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      exploreOpen ? "rotate-180 text-vermillion-bright" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>

                <div
                  role="menu"
                  className={`absolute left-1/2 top-full mt-3 w-[22rem] -translate-x-1/2 rounded-[14px] border border-gold-dim/20 bg-[#0c0906]/96 p-2 shadow-2xl backdrop-blur-md transition-all duration-200 ${
                    exploreOpen
                      ? "pointer-events-auto translate-y-0 opacity-100"
                      : "pointer-events-none -translate-y-1 opacity-0"
                  }`}
                >
                  <div className="grid grid-cols-2 gap-1">
                    {EXPLORE_LINKS.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={closeMenus}
                        role="menuitem"
                        className="group flex items-center gap-3 rounded-[10px] px-3 py-2.5 transition-colors hover:bg-white/5 focus:bg-white/5"
                      >
                        <span className="font-kanji grid h-8 w-8 shrink-0 place-items-center rounded-[8px] border border-gold-dim/20 text-sm text-vermillion-bright/80 transition-colors group-hover:border-vermillion-bright">
                          {link.kanji}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-foreground/82">
                            {link.label}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <ThemeSwitcher />

            <button
              type="button"
              onClick={toggleMute}
              aria-label={mute ? "Unmute sound" : "Mute sound"}
              aria-pressed={mute}
              className="grid h-9 w-9 place-items-center rounded-full border border-gold-dim/25 bg-black/15 text-foreground/62 transition-colors hover:border-vermillion-bright hover:text-vermillion-bright"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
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

            <Link
              href="/settings"
              onClick={closeMenus}
              aria-label="Settings"
              className="grid h-9 w-9 place-items-center rounded-full border border-gold-dim/25 bg-black/15 text-foreground/62 transition-colors hover:border-vermillion-bright hover:text-vermillion-bright"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 transition-transform duration-500 hover:rotate-90"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-pressed={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-full border border-gold-dim/25 bg-black/15 text-foreground/62 transition-colors hover:border-vermillion-bright hover:text-vermillion-bright lg:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                {mobileOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        className={`mx-auto mt-2 max-w-6xl overflow-hidden rounded-[14px] border border-gold-dim/20 bg-[#0c0906]/96 shadow-2xl backdrop-blur-md transition-all duration-300 lg:hidden ${
          mobileOpen ? "max-h-[70vh] opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <div className="grid gap-2 p-3">
          {[...PRIMARY_LINKS, ...EXPLORE_LINKS].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenus}
              className="flex items-center justify-between rounded-[10px] border border-gold-dim/15 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-foreground/78 transition-colors hover:border-vermillion-bright/70 hover:text-foreground"
            >
              <span>{link.label}</span>
              <span className="font-kanji text-xs text-vermillion-bright/70">
                {link.kanji}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
