"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NinjaBackground from "@/components/NinjaBackground";
import RasenganProvider from "@/components/rasengan/RasenganProvider";
import PixelStyles from "@/components/pixel/PixelStyles";
import PixelNinja from "@/components/pixel/PixelNinja";
import PixelProp from "@/components/pixel/PixelProp";
import {
  CustomParade,
  clearCustomParade,
  saveCustomParade,
  useCustomParade,
} from "@/components/parade/store";
import { BrushStroke } from "@/components/icons";
import { ROSTER } from "@/components/pixel/roster";

const MOODS = ["Comedic", "Heartfelt", "Epic", "Chaotic", "Romantic"] as const;

const EXAMPLES = [
  "A parade with just Kakashi, endlessly apologising for being late.",
  "Naruto and Sasuke bicker over who gets to lead the parade.",
  "Rock Lee and Might Guy turn the parade into a youth workout.",
  "Gaara reluctantly waves while Temari drags him along.",
];

export default function ParadeStudio() {
  const [cast, setCast] = useState<Set<string>>(new Set());
  const [scenario, setScenario] = useState("");
  const [mood, setMood] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CustomParade | null>(null);
  const active = useCustomParade();

  const nameById = useMemo(
    () => Object.fromEntries(ROSTER.map((c) => [c.id, c.name])),
    []
  );

  const toggle = (id: string) =>
    setCast((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const canSummon = scenario.trim().length > 0 && !loading;

  const summon = async () => {
    if (!scenario.trim()) {
      setError("Describe the parade you'd like first.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/parade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenario: scenario.trim(),
          cast: [...cast].map((id) => nameById[id] ?? id),
          mood,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "The summoning fizzled.");
      const parade = data as CustomParade;
      setResult(parade);
      // send it marching across every page
      saveCustomParade(parade);
      requestAnimationFrame(() =>
        document
          .getElementById("parade-result")
          ?.scrollIntoView({ behavior: "smooth", block: "start" })
      );
    } catch (e: any) {
      setError(e?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <RasenganProvider>
      <NinjaBackground />
      <Navbar />
      <PixelStyles />

      <main className="relative z-10 mx-auto max-w-5xl px-5 pb-24 pt-32">
        {/* header */}
        <div className="text-center">
          <p className="font-kanji text-sm tracking-[0.6em] text-vermillion-bright">
            SUMMON
          </p>
          <h1 className="font-display mt-3 text-5xl font-semibold uppercase tracking-[0.12em] text-foreground sm:text-6xl">
            Parade Studio
          </h1>
          <BrushStroke className="mx-auto mt-4 h-2.5 w-64 text-vermillion/70" />
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-foreground/50">
            Dream up your own parade. Choose who marches, describe the scene, and
            an AI scene-director will write a personalised little procession —
            then watch your shinobi walk across the stage and speak their lines.
          </p>
        </div>

        {/* a custom parade is already marching — let them know / restore */}
        {active && !result && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 rounded-xl border border-vermillion-bright/30 bg-vermillion/10 px-5 py-3 text-center">
            <span className="text-xs text-foreground/80">
              <span className="font-semibold text-vermillion-bright">
                “{active.title}”
              </span>{" "}
              is currently marching across the village.
            </span>
            <button
              onClick={() => clearCustomParade()}
              className="rounded-full border border-gold-dim/40 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-foreground/65 transition-colors hover:border-vermillion-bright hover:text-vermillion-bright"
            >
              Restore default parade
            </button>
          </div>
        )}

        {/* composer */}
        <section className="mt-14 space-y-10 rounded-2xl border border-gold-dim/25 bg-[#0d0f16]/70 p-6 shadow-inner sm:p-8">
          {/* step 1 — cast */}
          <div>
            <StepHeader n="01" title="Choose your cast" hint="optional" />
            <p className="mb-4 text-xs text-foreground/45">
              Tap the shinobi you want to star. Leave it empty and the AI will
              cast an ensemble for you.
            </p>
            <div className="grid max-h-64 grid-cols-3 gap-2 overflow-y-auto pr-1 sm:grid-cols-5 md:grid-cols-6">
              {ROSTER.map((c) => {
                const selected = cast.has(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggle(c.id)}
                    title={c.name}
                    className="group flex flex-col items-center gap-1 rounded-lg border p-2 transition-all hover:-translate-y-0.5"
                    style={{
                      borderColor: selected ? c.accent : "rgba(122,106,72,0.22)",
                      boxShadow: selected ? `0 0 16px ${c.accent}44` : "none",
                      background: selected ? `${c.accent}14` : "rgba(0,0,0,0.25)",
                    }}
                  >
                    <span className="grid h-12 w-full place-items-end overflow-hidden">
                      <PixelNinja
                        id={c.id}
                        scale={3.4}
                        anim={c.anim}
                        name={c.name}
                        team={c.team}
                        village={c.village}
                      />
                    </span>
                    <span className="line-clamp-1 w-full text-center text-[9px] font-semibold leading-tight text-foreground/70 group-hover:text-foreground">
                      {c.short ?? c.name.split(" ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>
            {cast.size > 0 && (
              <button
                onClick={() => setCast(new Set())}
                className="mt-3 text-[11px] uppercase tracking-[0.2em] text-foreground/40 transition-colors hover:text-vermillion-bright"
              >
                Clear cast ({cast.size})
              </button>
            )}
          </div>

          {/* step 2 — scenario */}
          <div>
            <StepHeader n="02" title="Set the scene" />
            <textarea
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
              rows={3}
              placeholder="e.g. I want a parade with just Kakashi, and he keeps stopping to read his book while everyone waits…"
              className="font-kanji w-full resize-none rounded-lg border border-gold-dim/40 bg-[#0d0f16]/90 px-4 py-3 text-sm leading-relaxed text-foreground placeholder-foreground/30 shadow-inner transition-colors focus:border-vermillion-bright focus:outline-none"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              {EXAMPLES.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => setScenario(ex)}
                  className="rounded-full border border-gold-dim/25 bg-black/25 px-3 py-1.5 text-[11px] text-foreground/55 transition-colors hover:border-vermillion-bright/60 hover:text-foreground"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>

          {/* step 3 — mood */}
          <div>
            <StepHeader n="03" title="Pick a mood" hint="optional" />
            <div className="flex flex-wrap gap-2">
              {MOODS.map((m) => {
                const active = mood === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMood(active ? "" : m)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] transition-all ${
                      active
                        ? "border-vermillion-bright bg-vermillion/15 text-vermillion-bright"
                        : "border-gold-dim/30 text-foreground/55 hover:border-vermillion-bright/50 hover:text-foreground"
                    }`}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
          </div>

          {/* summon */}
          <div className="flex flex-col items-center gap-3 pt-2">
            <button
              onClick={summon}
              disabled={!canSummon}
              data-rasengan-target
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border-2 border-vermillion-bright/70 bg-vermillion/15 px-9 py-3.5 text-sm font-semibold uppercase tracking-[0.25em] text-foreground transition-all hover:bg-vermillion/25 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-vermillion-bright border-t-transparent" />
                  Summoning…
                </>
              ) : (
                <>
                  <span className="font-kanji text-vermillion-bright">印</span>
                  Summon the Parade
                </>
              )}
            </button>
            {error && (
              <p className="font-kanji text-center text-xs text-vermillion-bright/80">
                {error}
              </p>
            )}
          </div>
        </section>

        {/* result */}
        {result && (
          <section id="parade-result" className="mt-16 scroll-mt-28">
            <div className="mb-6 flex items-center gap-4">
              <span className="hanko flex h-10 w-10 items-center justify-center text-[9px] font-semibold">
                映
              </span>
              <div className="flex-1">
                <h2 className="font-display text-2xl font-semibold tracking-wide text-foreground">
                  {result.title}
                </h2>
                <p className="mt-0.5 text-sm text-foreground/50">{result.intro}</p>
              </div>
            </div>

            {/* it's live — confirm and point them to it */}
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-vermillion-bright/40 bg-vermillion/10 px-6 py-6 text-center">
              <span className="font-kanji text-2xl">🏮🎉</span>
              <p className="text-sm text-foreground/85">
                Your parade is now marching across the whole village! You'll spot
                it walking along the bottom of every page.
              </p>
              <Link
                href="/#home"
                data-rasengan-target
                className="mt-1 inline-flex items-center gap-2 rounded-full border border-vermillion-bright/70 bg-vermillion/15 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-foreground transition-all hover:bg-vermillion/25"
              >
                See it live on the home page →
              </Link>
            </div>

            {/* storyboard / script */}
            <div className="mt-10">
              <div className="mb-4 flex items-center gap-4">
                <span className="font-kanji text-[11px] uppercase tracking-[0.3em] text-foreground/40">
                  The Script
                </span>
                <span className="rule-gold flex-1" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {result.scenes.map((scene, si) => (
                  <div
                    key={scene.id}
                    className="rounded-xl border border-gold-dim/20 bg-[#0d0f16]/60 p-4"
                  >
                    <div className="mb-3 flex items-center gap-2">
                      <span className="hanko flex h-6 min-w-6 items-center justify-center px-1.5 text-[9px] font-semibold">
                        {si + 1}
                      </span>
                      <span className="font-kanji text-[11px] uppercase tracking-[0.15em] text-foreground/55">
                        {scene.caption}
                      </span>
                    </div>
                    <ul className="space-y-3">
                      {scene.actors.map((a, ai) => (
                        <li key={ai} className="flex items-start gap-3">
                          <span className="mt-0.5 grid h-10 w-8 shrink-0 place-items-end overflow-hidden">
                            <PixelNinja
                              id={a.charId}
                              scale={2.6}
                              anim={a.anim}
                              name={a.name}
                              team={a.team}
                              village={a.village}
                            />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span
                              className="block text-xs font-semibold"
                              style={{ color: a.accent }}
                            >
                              {a.name}
                            </span>
                            <span className="block text-sm leading-snug text-foreground/75">
                              “{a.line}”
                            </span>
                          </span>
                          {a.prop && (
                            <span className="mt-0.5 grid h-9 w-8 shrink-0 place-items-center">
                              <PixelProp id={a.prop} scale={3} />
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <button
                onClick={summon}
                disabled={loading}
                className="border border-gold-dim/40 px-7 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-foreground/75 transition-colors hover:border-vermillion-bright hover:text-vermillion-bright disabled:opacity-40"
              >
                Summon again
              </button>
              <button
                onClick={() => {
                  setResult(null);
                  setScenario("");
                  setCast(new Set());
                  setMood("");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="border border-gold-dim/40 px-7 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-foreground/75 transition-colors hover:border-vermillion-bright hover:text-vermillion-bright"
              >
                Start over
              </button>
              <button
                onClick={() => {
                  clearCustomParade();
                  setResult(null);
                }}
                className="border border-gold-dim/40 px-7 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-foreground/55 transition-colors hover:border-vermillion-bright hover:text-vermillion-bright"
              >
                Restore village parade
              </button>
            </div>
          </section>
        )}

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

function StepHeader({
  n,
  title,
  hint,
}: {
  n: string;
  title: string;
  hint?: string;
}) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="font-display text-sm font-semibold text-vermillion-bright/80">
        {n}
      </span>
      <h3 className="font-display text-lg font-semibold tracking-wide text-foreground">
        {title}
      </h3>
      {hint && (
        <span className="text-[10px] uppercase tracking-[0.2em] text-foreground/30">
          {hint}
        </span>
      )}
      <span className="rule-gold flex-1" />
    </div>
  );
}
