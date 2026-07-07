"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NinjaBackground from "@/components/NinjaBackground";
import RasenganProvider from "@/components/rasengan/RasenganProvider";
import { BrushStroke } from "@/components/icons";
import { Settings, useSettings } from "@/components/useSettings";
import { DUEL_BACKDROPS } from "@/components/pixel/DuelBackdrops";
import CharacterMon from "@/components/theme/CharacterMon";
import { CharacterTheme, THEMES, getTheme } from "@/components/theme/themes";

type ToggleRow = {
  key: "villageLife";
  kanji: string;
  title: string;
  desc: string;
};

const ROWS: ToggleRow[] = [
  {
    key: "villageLife",
    kanji: "町",
    title: "Village Life",
    desc: "The wandering shinobi who stroll across the bottom of every page. Hover one to make it pause and speak.",
  },
];

function Switch({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="relative h-7 w-12 shrink-0 rounded-full border transition-colors"
      style={{
        borderColor: on ? "rgba(214,120,60,0.8)" : "rgba(122,106,72,0.35)",
        background: on ? "rgba(214,120,60,0.25)" : "rgba(0,0,0,0.35)",
      }}
    >
      <span
        className="absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full transition-all"
        style={{
          left: on ? "calc(100% - 1.5rem)" : "0.15rem",
          background: on ? "var(--vermillion-bright)" : "#6a6152",
          boxShadow: on ? "0 0 10px var(--vermillion)" : "none",
        }}
      />
    </button>
  );
}

function Swatches({ colors, size = 16 }: { colors: string[]; size?: number }) {
  return (
    <span className="flex gap-1">
      {colors.map((c, i) => (
        <span
          key={i}
          className="rounded-[3px] ring-1 ring-black/25"
          style={{ background: c, width: size, height: size }}
        />
      ))}
    </span>
  );
}

/** One character in the gallery — a live preview painted in that theme's palette. */
function ThemeCard({
  theme,
  active,
  onSelect,
}: {
  theme: CharacterTheme;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      aria-pressed={active}
      className="group relative overflow-hidden rounded-2xl border p-4 text-left transition-transform duration-300 hover:-translate-y-0.5"
      style={{
        background: `linear-gradient(160deg, ${theme.bg} 0%, ${theme.swatches[0]} 130%)`,
        color: theme.fg,
        borderColor: active ? theme.accent : "rgba(255,255,255,0.08)",
        boxShadow: active
          ? `0 0 0 1px ${theme.accent}, 0 12px 40px -12px ${theme.accent}`
          : "0 8px 24px -16px rgba(0,0,0,0.9)",
      }}
    >
      {/* accent wash echoing the character's aura */}
      <span
        className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full blur-2xl transition-opacity duration-300"
        style={{ background: theme.accent, opacity: active ? 0.35 : 0.16 }}
      />

      {active && (
        <span
          className="absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full text-[11px] font-bold"
          style={{ background: theme.accent, color: theme.bg }}
        >
          ✓
        </span>
      )}

      <div className="relative flex items-center gap-3">
        <span
          className="grid h-12 w-12 shrink-0 place-items-center rounded-xl"
          style={{
            color: theme.accent,
            background: "rgba(0,0,0,0.28)",
            boxShadow: `inset 0 0 0 1px ${theme.accent}40`,
          }}
        >
          <CharacterMon theme={theme} className="h-9 w-9" />
        </span>
        <div className="min-w-0">
          <p className="font-kanji text-[10px] tracking-[0.2em]" style={{ opacity: 0.55 }}>
            {theme.reading}
          </p>
          <h3 className="font-display truncate text-lg font-semibold leading-tight">
            {theme.name}
          </h3>
        </div>
      </div>

      <p className="relative mt-3 text-[11px] font-medium uppercase tracking-[0.14em]" style={{ color: theme.accent }}>
        {theme.epithet}
      </p>

      <div className="relative mt-3 flex items-center justify-between">
        <Swatches colors={theme.swatches} size={15} />
        <span className="text-[10px] tracking-[0.2em] opacity-45 transition-opacity group-hover:opacity-80">
          {active ? "ACTIVE" : "EQUIP →"}
        </span>
      </div>
    </button>
  );
}

export default function SettingsPage() {
  const [settings, set] = useSettings();
  const current = getTheme(settings.theme);

  return (
    <RasenganProvider>
      <NinjaBackground />
      <Navbar />

      <main className="relative z-10 mx-auto min-h-screen max-w-5xl px-5 pb-24 pt-32">
        {/* header */}
        <div className="text-center">
          <p className="font-kanji text-sm tracking-[0.6em] text-vermillion-bright">設定</p>
          <h1 className="font-display mt-3 text-5xl font-semibold uppercase tracking-[0.12em] text-foreground sm:text-6xl">
            Settings
          </h1>
          <BrushStroke className="mx-auto mt-4 h-2.5 w-56 text-vermillion/70" />
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-foreground/50">
            Bind the shrine to your favourite shinobi. Every page takes on their
            colours — chosen once and remembered on this device.
          </p>
        </div>

        {/* ================= CHARACTER THEME GALLERY ================= */}
        <section className="mt-14">
          <div className="mb-5 flex items-center gap-4">
            <span className="hanko flex h-10 w-10 items-center justify-center text-[9px] font-semibold">
              忍
            </span>
            <h2 className="font-display text-2xl font-semibold tracking-wide text-foreground">
              Your Shinobi
            </h2>
            <span className="rule-gold flex-1" />
          </div>

          {/* featured banner for the active pick */}
          <div className="relative mb-6 overflow-hidden rounded-2xl border border-gold-dim/25 bg-ink/70 p-6 sm:p-8">
            <span
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl"
              style={{ background: "var(--aura)", opacity: 0.22 }}
            />
            <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:items-center">
              <span className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl border border-gold-dim/30 bg-black/30 text-vermillion">
                <CharacterMon theme={current} className="h-16 w-16" />
              </span>
              <div className="min-w-0 flex-1 text-center sm:text-left">
                <p className="font-kanji text-xs tracking-[0.3em] text-foreground/45">
                  {current.reading}
                </p>
                <h3 className="font-display mt-1 text-3xl font-semibold tracking-wide text-foreground">
                  {current.name}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-vermillion-bright">
                  {current.epithet}
                </p>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-foreground/55 sm:mx-0">
                  {current.note}
                </p>
                <div className="mt-4 flex items-center justify-center gap-2 sm:justify-start">
                  <Swatches colors={[current.bg, ...current.swatches, current.fg]} size={18} />
                </div>
              </div>
            </div>
          </div>

          {/* the roster */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {THEMES.map((theme) => (
              <ThemeCard
                key={theme.id}
                theme={theme}
                active={settings.theme === theme.id}
                onSelect={() => set("theme", theme.id)}
              />
            ))}
          </div>
        </section>

        {/* ================= AMBIENCE ================= */}
        <section className="mt-16">
          <div className="mb-5 flex items-center gap-4">
            <span className="hanko flex h-10 w-10 items-center justify-center text-[9px] font-semibold">
              AMB
            </span>
            <h2 className="font-display text-2xl font-semibold tracking-wide text-foreground">
              Ambience
            </h2>
            <span className="rule-gold flex-1" />
          </div>

          <div className="divide-y divide-gold-dim/10 overflow-hidden rounded-xl border border-gold-dim/25 bg-ink/70">
            {ROWS.map((row) => (
              <div key={row.key} className="flex items-center gap-4 p-5 sm:gap-6">
                <span className="font-kanji grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-gold-dim/25 bg-black/40 text-lg text-gold">
                  {row.kanji}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-base font-semibold tracking-wide text-foreground">
                    {row.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-foreground/45">{row.desc}</p>
                </div>
                <Switch on={settings[row.key]} onChange={(v) => set(row.key, v)} />
              </div>
            ))}
          </div>
        </section>

        {/* ================= DUEL BACKDROP ================= */}
        <section className="mt-14">
          <div className="mb-5 flex items-center gap-4">
            <span className="hanko flex h-10 w-10 items-center justify-center text-[9px] font-semibold">
              BTL
            </span>
            <h2 className="font-display text-2xl font-semibold tracking-wide text-foreground">
              Rival Duel Backdrop
            </h2>
            <span className="rule-gold flex-1" />
          </div>
          <p className="mb-4 text-xs leading-relaxed text-foreground/45">
            Where Naruto and Sasuke — or whoever you pit against each other — clash on the home page.
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {DUEL_BACKDROPS.map((b) => {
              const active = settings.duelBackdrop === b.id;
              return (
                <button
                  key={b.id}
                  onClick={() => set("duelBackdrop", b.id)}
                  className="group overflow-hidden rounded-xl border text-left transition-all"
                  style={{
                    borderColor: active ? "var(--vermillion-bright)" : "rgba(122,106,72,0.3)",
                    boxShadow: active ? "0 0 18px rgba(255,156,58,0.25)" : "none",
                  }}
                  aria-pressed={active}
                >
                  <span className="relative block h-16 w-full overflow-hidden transition-transform group-hover:scale-[1.03]" style={{ background: b.swatch }}>
                    <span
                      className="absolute right-1.5 top-1.5 rounded-sm px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.15em]"
                      style={{
                        background: "rgba(0,0,0,0.45)",
                        color: b.style === "ink" ? "#e7dcc4" : "#ffd9a0",
                      }}
                    >
                      {b.style === "ink" ? "✒ Ink" : "✦ Painted"}
                    </span>
                  </span>
                  <span className="flex items-center justify-between gap-2 px-3 py-2">
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-semibold text-foreground">{b.name}</span>
                      <span className="font-kanji block text-[9px] text-foreground/40">{b.kanji}</span>
                    </span>
                    {active && <span className="shrink-0 text-xs text-vermillion-bright">✦</span>}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="mt-16 text-center">
          <Link
            href="/#home"
            data-rasengan-target
            className="inline-flex items-center gap-2 border border-gold-dim/40 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.3em] text-foreground/70 transition-colors hover:border-vermillion-bright hover:text-vermillion-bright"
          >
            ← Back to the village
          </Link>
        </div>
      </main>

      <Footer />
    </RasenganProvider>
  );
}
