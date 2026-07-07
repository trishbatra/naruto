"use client";

import { useMemo, useState, type MouseEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { VillageCrest, type VillageType } from "@/components/crests";
import { BrushStroke } from "@/components/icons";
import PixelNinja from "@/components/pixel/PixelNinja";
import PixelStyles from "@/components/pixel/PixelStyles";
import { ROSTER } from "@/components/pixel/roster";
import { useRasengan } from "@/components/rasengan/RasenganProvider";
import { playVillage } from "@/components/rasengan/sound";
import VillageAmbience from "@/components/villages/VillageAmbience";
import { VILLAGES } from "@/data/villages";

const KAGE_NOTES: Record<VillageType, string> = {
  leaf: "Hiruzen, Tsunade, Kakashi, Naruto",
  sand: "Gaara",
  mist: "Mei Terumi",
  cloud: "A, Fourth Raikage",
  stone: "Onoki",
};

function villageByType(type: VillageType | null) {
  return VILLAGES.find((v) => v.type === type) ?? null;
}

export default function WorldExperience() {
  const [selected, setSelected] = useState<VillageType | null>("leaf");
  const [hovered, setHovered] = useState<VillageType | null>(null);
  const { launchAt } = useRasengan();
  const village = villageByType(selected);

  const notable = useMemo(() => {
    if (!village) return [];
    return ROSTER.filter((c) => c.village === village.name).slice(0, 6);
  }, [village]);

  const choose = (
    e: MouseEvent<HTMLButtonElement>,
    type: VillageType
  ) => {
    if (selected === type) {
      setSelected(null);
      return;
    }
    const el = e.currentTarget;
    launchAt(el, () => {
      setSelected(type);
      playVillage(type);
    });
  };

  return (
    <>
      <PixelStyles />
      <section className="relative mx-auto max-w-6xl px-5 pb-24 pt-32">
        <div className="text-center">
          <p className="font-kanji text-sm tracking-[0.6em] text-vermillion-bright">
            WORLD
          </p>
          <h1 className="font-display mt-3 text-5xl font-semibold uppercase tracking-[0.12em] text-foreground sm:text-6xl">
            Five Nations
          </h1>
          <BrushStroke className="mx-auto mt-4 h-2.5 w-64 text-vermillion/70" />
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-foreground/50">
            A stylized map of the great shinobi villages. Select a crest to
            open the village weather, lore, kage, and notable names.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <section
            aria-label="Five Great Nations map"
            className="relative overflow-hidden border border-gold-dim/25 bg-[#111827]/80 p-4 sm:p-6"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.08] seigaiha"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(80% 70% at 50% 45%, rgba(244,198,79,0.12), transparent 64%), radial-gradient(60% 45% at 80% 20%, rgba(111,208,255,0.08), transparent 60%)",
              }}
            />

            <div className="relative hidden aspect-[16/10] lg:block">
              <svg
                viewBox="-5 0 110 85"
                className="absolute inset-0 h-full w-full"
                role="img"
                aria-label="Stylized land shapes for the Five Great Nations"
              >
                <defs>
                  <filter id="map-glow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="1.6" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <path
                  d="M6 75 C10 26 38 7 54 8 C78 10 97 27 100 57 C91 76 62 86 34 80 C23 78 13 78 6 75 Z"
                  fill="#141d30"
                  stroke="rgba(244,198,79,0.22)"
                  strokeWidth="0.8"
                />
                <path
                  d="M10 70 C34 50 61 45 95 58"
                  fill="none"
                  stroke="rgba(242,231,208,0.12)"
                  strokeWidth="0.8"
                  strokeDasharray="2 4"
                />
                <path
                  d="M28 9 C34 28 35 49 22 74"
                  fill="none"
                  stroke="rgba(242,231,208,0.1)"
                  strokeWidth="0.8"
                  strokeDasharray="2 5"
                />
                {VILLAGES.map((v) => {
                  const active = selected === v.type || hovered === v.type;
                  return (
                    <path
                      key={v.type}
                      d={v.map.path}
                      fill={active ? `${v.accent}33` : "rgba(37,49,73,0.82)"}
                      stroke={active ? v.accent : "rgba(244,198,79,0.18)"}
                      strokeWidth={active ? 1.5 : 0.8}
                      filter={active ? "url(#map-glow)" : undefined}
                    />
                  );
                })}
              </svg>

              {VILLAGES.map((v) => {
                const active = selected === v.type;
                return (
                  <button
                    key={v.type}
                    type="button"
                    data-rasengan-target
                    onMouseEnter={() => setHovered(v.type)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(v.type)}
                    onBlur={() => setHovered(null)}
                    onClick={(e) => choose(e, v.type)}
                    aria-pressed={active}
                    aria-label={`${active ? "Close" : "Open"} ${v.name}`}
                    className="absolute grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center border bg-[#0d1220]/86 transition-transform hover:scale-110"
                    style={{
                      left: `${v.map.x}%`,
                      top: `${v.map.y}%`,
                      color: active ? v.accent : "rgba(240,230,210,0.74)",
                      borderColor: active ? v.accent : "rgba(122,106,72,0.35)",
                      boxShadow: active ? `0 0 28px ${v.accent}55` : "none",
                    }}
                  >
                    <VillageCrest type={v.type} className="h-10 w-10" ring={false} />
                  </button>
                );
              })}

              <div className="absolute bottom-0 left-0 border border-gold-dim/20 bg-black/30 px-4 py-3">
                <p className="font-kanji text-[10px] uppercase tracking-[0.25em] text-foreground/45">
                  Click a crest
                </p>
                <p className="mt-1 text-xs text-foreground/65">
                  {village ? village.mood : "The map waits for a village signal."}
                </p>
              </div>
            </div>

            <div className="grid gap-3 lg:hidden">
              {VILLAGES.map((v) => {
                const active = selected === v.type;
                return (
                  <button
                    key={v.type}
                    type="button"
                    data-rasengan-target
                    onClick={(e) => choose(e, v.type)}
                    aria-pressed={active}
                    className="flex items-center gap-4 border bg-[#111827]/80 p-4 text-left transition-colors"
                    style={{
                      borderColor: active ? v.accent : "rgba(122,106,72,0.28)",
                      color: active ? v.accent : "var(--foreground)",
                    }}
                  >
                    <VillageCrest type={v.type} className="h-11 w-11" ring={false} />
                    <span className="min-w-0">
                      <span className="font-display block text-lg font-semibold text-foreground">
                        {v.name}
                      </span>
                      <span className="text-xs text-foreground/45">
                        {v.nation} - {v.romaji}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="relative min-h-[560px] overflow-hidden border border-gold-dim/25 bg-[#141d3a]/78">
            <AnimatePresence>
              {selected && <VillageAmbience key={selected} type={selected} />}
            </AnimatePresence>

            <div className="relative z-10 p-5 sm:p-7">
              <AnimatePresence mode="wait">
                {village ? (
                  <motion.div
                    key={village.type}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className="grid h-20 w-20 shrink-0 place-items-center border bg-black/22"
                        style={{ borderColor: `${village.accent}70`, color: village.accent }}
                      >
                        <VillageCrest type={village.type} className="h-14 w-14" ring={false} />
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelected(null)}
                        className="border border-gold-dim/30 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground/55 transition-colors hover:border-vermillion-bright hover:text-vermillion-bright"
                      >
                        Close
                      </button>
                    </div>

                    <p
                      className="font-kanji mt-6 text-xs uppercase tracking-[0.35em]"
                      style={{ color: village.accent }}
                    >
                      {village.jp}
                    </p>
                    <h2 className="font-display mt-2 text-4xl font-semibold tracking-wide text-foreground">
                      {village.name}
                    </h2>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-foreground/42">
                      {village.romaji} - {village.nation}
                    </p>

                    <div className="rule-gold my-5" />

                    <dl className="grid grid-cols-2 gap-4 text-sm">
                      <div className="border border-gold-dim/20 bg-black/18 p-3">
                        <dt className="text-[10px] uppercase tracking-[0.2em] text-foreground/38">
                          Kage
                        </dt>
                        <dd className="mt-1 text-foreground/82">
                          {village.kage}
                          <span className="mt-1 block text-xs text-foreground/45">
                            {KAGE_NOTES[village.type]}
                          </span>
                        </dd>
                      </div>
                      <div className="border border-gold-dim/20 bg-black/18 p-3">
                        <dt className="text-[10px] uppercase tracking-[0.2em] text-foreground/38">
                          Element
                        </dt>
                        <dd className="mt-1 text-foreground/82">
                          {village.element.label}
                          <span
                            className="font-kanji ml-2 inline-grid h-7 w-7 place-items-center"
                            style={{ background: village.accent, color: "#100c06" }}
                          >
                            {village.element.kanji}
                          </span>
                        </dd>
                      </div>
                    </dl>

                    <p className="mt-5 text-sm leading-relaxed text-foreground/62">
                      {village.blurb}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-foreground/45">
                      Weather ambience: {village.mood}
                    </p>

                    <div className="mt-7">
                      <p className="text-[10px] uppercase tracking-[0.25em] text-foreground/40">
                        Notable Shinobi
                      </p>
                      <div className="mt-3 flex flex-wrap items-end gap-x-5 gap-y-4">
                        {notable.map((c) => (
                          <div key={c.id} className="flex flex-col items-center">
                            <PixelNinja id={c.id} scale={5.2} anim={c.anim} />
                            <span className="mt-1 text-[9px] tracking-wide text-foreground/60">
                              {c.short ?? c.name.split(" ")[0]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link
                        href="/shinobi"
                        className="border px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors"
                        style={{ borderColor: `${village.accent}88`, color: village.accent }}
                      >
                        Shinobi Archive
                      </Link>
                      <Link
                        href="/#jutsu"
                        className="border border-gold-dim/30 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/60 transition-colors hover:border-vermillion-bright hover:text-vermillion-bright"
                      >
                        Jutsu Scrolls
                      </Link>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="grid min-h-[500px] place-items-center text-center"
                  >
                    <div>
                      <span className="hanko mx-auto flex h-14 w-14 items-center justify-center text-sm">
                        MAP
                      </span>
                      <h2 className="font-display mt-5 text-3xl font-semibold tracking-wide text-foreground">
                        Select a Village
                      </h2>
                      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-foreground/50">
                        The map panel opens with lore, weather, and village
                        shinobi when a crest is chosen.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
