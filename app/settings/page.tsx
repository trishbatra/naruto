"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NinjaBackground from "@/components/NinjaBackground";
import RasenganProvider from "@/components/rasengan/RasenganProvider";
import { BrushStroke } from "@/components/icons";
import { Settings, useSettings } from "@/components/useSettings";

type ToggleRow = {
  key: keyof Settings;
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
          background: on ? "#e0843c" : "#6a6152",
          boxShadow: on ? "0 0 10px rgba(224,132,60,0.7)" : "none",
        }}
      />
    </button>
  );
}

export default function SettingsPage() {
  const [settings, set] = useSettings();

  return (
    <RasenganProvider>
      <NinjaBackground />
      <Navbar />

      <main className="relative z-10 mx-auto min-h-screen max-w-3xl px-5 pb-24 pt-32">
        {/* header */}
        <div className="text-center">
          <p className="font-kanji text-sm tracking-[0.6em] text-vermillion-bright">設定</p>
          <h1 className="font-display mt-3 text-5xl font-semibold uppercase tracking-[0.12em] text-foreground sm:text-6xl">
            Settings
          </h1>
          <BrushStroke className="mx-auto mt-4 h-2.5 w-56 text-vermillion/70" />
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-foreground/50">
            Tune the ambience of the shrine. Your choices are remembered on this device.
          </p>
        </div>

        {/* ambience group */}
        <section className="mt-14">
          <div className="mb-5 flex items-center gap-4">
            <span className="hanko flex h-10 w-10 items-center justify-center text-[9px] font-semibold">
              AMB
            </span>
            <h2 className="font-display text-2xl font-semibold tracking-wide text-foreground">
              Ambience
            </h2>
            <span className="rule-gold flex-1" />
          </div>

          <div className="divide-y divide-gold-dim/10 overflow-hidden rounded-xl border border-gold-dim/25 bg-[#0d0f16]/70">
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
