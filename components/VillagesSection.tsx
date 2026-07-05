"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { VillageCrest, VillageType } from "./crests";
import PixelNinja from "./pixel/PixelNinja";
import PixelStyles from "./pixel/PixelStyles";
import { ROSTER } from "./pixel/roster";
import SectionTitle from "./SectionTitle";
import VillageAmbience from "./villages/VillageAmbience";
import { useRasengan } from "./rasengan/RasenganProvider";
import { playVillage } from "./rasengan/sound";

type Village = {
  type: VillageType;
  banner: string; // vertical banner kanji
  name: string;
  jp: string;
  romaji: string;
  nation: string;
  nationJp: string;
  kage: string;
  element: { kanji: string; label: string };
  accent: string;
  blurb: string;
};

const VILLAGES: Village[] = [
  {
    type: "leaf",
    banner: "LEAF",
    name: "Hidden Leaf",
    jp: "Village Hidden in the Leaves",
    romaji: "Konohagakure",
    nation: "Land of Fire",
    nationJp: "FIRE",
    kage: "Hokage",
    element: { kanji: "F", label: "Fire" },
    accent: "#4f9d54",
    blurb:
      "Strongest of the five great villages and home of Team 7. Its shinobi are bound by the Will of Fire — the belief that the village is one family worth dying for.",
  },
  {
    type: "sand",
    banner: "SAND",
    name: "Hidden Sand",
    jp: "Village Hidden in the Sand",
    romaji: "Sunagakure",
    nation: "Land of Wind",
    nationJp: "WIND",
    kage: "Kazekage",
    element: { kanji: "W", label: "Wind" },
    accent: "#d7a13f",
    blurb:
      "A village of puppet masters hidden deep in the desert. Home of Gaara, who rose from feared jinchūriki to the youngest Kazekage in its history.",
  },
  {
    type: "mist",
    banner: "MIST",
    name: "Hidden Mist",
    jp: "Village Hidden in the Mist",
    romaji: "Kirigakure",
    nation: "Land of Water",
    nationJp: "WATER",
    kage: "Mizukage",
    element: { kanji: "A", label: "Water" },
    accent: "#3fa6a6",
    blurb:
      "Once called the Bloody Mist for its brutal graduation trials. Birthplace of the Seven Ninja Swordsmen and their legendary blades.",
  },
  {
    type: "cloud",
    banner: "CLOUD",
    name: "Hidden Cloud",
    jp: "Village Hidden in the Clouds",
    romaji: "Kumogakure",
    nation: "Land of Lightning",
    nationJp: "LIGHTNING",
    kage: "Raikage",
    element: { kanji: "L", label: "Lightning" },
    accent: "#7d88d6",
    blurb:
      "A fortress raised among mountain peaks and thunderheads. A village of raw power, home to Killer B and the ever-charging Raikage.",
  },
  {
    type: "stone",
    banner: "STONE",
    name: "Hidden Stone",
    jp: "Village Hidden in the Stones",
    romaji: "Iwagakure",
    nation: "Land of Earth",
    nationJp: "EARTH",
    kage: "Tsuchikage",
    element: { kanji: "E", label: "Earth" },
    accent: "#bb8353",
    blurb:
      "A rugged stronghold carved into sheer cliffs. Proud, stubborn and unbreakable — home of Deidara and the diminutive, immovable Tsuchikage.",
  },
];

export default function VillagesSection() {
  const [hovered, setHovered] = useState<VillageType | null>(null);
  const [selected, setSelected] = useState<VillageType | null>(null);
  const { launchAt } = useRasengan();
  const village = VILLAGES.find((v) => v.type === selected) ?? null;
  const villageSprites = village
    ? ROSTER.filter((c) => c.village === village.name)
    : [];

  return (
    <section
      id="villages"
      className="relative z-10 mx-auto max-w-6xl overflow-hidden px-5 py-28"
    >
      <PixelStyles />

      {/* weather for the chosen village — kept behind the content, inside
          the section only (mist / sandstorm / rockfall / …) */}
      <AnimatePresence>
        {selected && <VillageAmbience key={selected} type={selected} />}
      </AnimatePresence>

      <div className="relative z-10">
      <style>{`
        @keyframes banner-idle {
          0%,100% { transform: translateY(-6px) rotate(-0.6deg) skewX(-0.3deg); }
          30% { transform: translateY(-6px) rotate(0.5deg) skewX(0.2deg); }
          60% { transform: translateY(-6px) rotate(-0.4deg) skewX(-0.2deg); }
        }
        @keyframes banner-sway {
          0%,100% { transform: translateY(-6px) rotate(-1.8deg) skewX(-0.6deg); }
          25% { transform: translateY(-8px) rotate(1.4deg) skewX(0.5deg); }
          50% { transform: translateY(-6px) rotate(-1.6deg) skewX(-0.4deg); }
          75% { transform: translateY(-7px) rotate(1.2deg) skewX(0.3deg); }
        }
      `}</style>

      <SectionTitle
        kanji="NATIONS"
        title="The Five Villages"
        sub="Each banner flies a village's name. Click one — a rasengan tears it open and the village weather rolls in."
      />

      {/* ---- hanging nobori banners ---- */}
      <div className="mt-16 flex justify-center">
        <div className="relative">
          {/* top rail the banners hang from */}
          <div className="absolute -top-2 left-1/2 h-2.5 w-[106%] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#5a4028] to-[#33230f] shadow-[0_3px_8px_rgba(0,0,0,0.5)]" />
          <div className="absolute -top-3 left-1/2 h-1 w-[108%] -translate-x-1/2 rounded-full bg-[#6a5030]/40 blur-sm" />

          <div className="flex items-start gap-3 pt-3 sm:gap-6">
            {VILLAGES.map((v, idx) => {
              const lit = hovered === v.type || selected === v.type;
              const isSel = selected === v.type;
              return (
                <button
                  key={v.type}
                  data-rasengan-target
                  onMouseEnter={() => setHovered(v.type)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(v.type)}
                  onBlur={() => setHovered(null)}
                  onClick={(e) => {
                    // furling the open banner closed needs no fireworks
                    if (selected === v.type) {
                      setSelected(null);
                      return;
                    }
                    // rasengan strikes the flag, THEN the village opens
                    launchAt(e.currentTarget, () => {
                      setSelected(v.type);
                      playVillage(v.type);
                    });
                  }}
                  aria-pressed={isSel}
                  aria-label={v.name}
                  className="group flex flex-col items-center outline-none"
                >
                  {/* rope tie to the rail */}
                  <span className="h-4 w-[2px] bg-[#6a5030]" />

                  {/* cloth banner */}
                  <span
                    className="relative flex h-72 w-[4.6rem] flex-col items-center justify-between overflow-hidden pb-3 pt-4 transition-[filter,box-shadow] duration-300 sm:h-[26rem] sm:w-28"
                    style={{
                      background: lit
                        ? `linear-gradient(180deg, #1c2130 0%, #141826 100%)`
                        : `linear-gradient(180deg, #12131b 0%, #0e0f16 100%)`,
                      boxShadow: lit
                        ? `0 10px 30px -6px ${v.accent}66, inset 0 0 0 1px ${v.accent}88`
                        : "inset 0 0 0 1px rgba(122,106,72,0.25)",
                      filter: lit ? "none" : "saturate(0.6) brightness(0.85)",
                      animation: lit
                        ? "banner-sway 2.4s ease-in-out infinite"
                        : `banner-idle 4.5s ease-in-out infinite`,
                      animationDelay: lit ? "0s" : `${idx * 0.4}s`,
                      transformOrigin: "top center",
                    }}
                  >
                    {/* accent binding on the left edge */}
                    <span
                      className="absolute inset-y-0 left-0 w-[3px]"
                      style={{ background: v.accent, opacity: lit ? 1 : 0.5 }}
                    />
                    {/* cloth weave */}
                    <span
                      className="pointer-events-none absolute inset-0 opacity-[0.06]"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(90deg, #fff 0 1px, transparent 1px 5px)",
                      }}
                    />

                    {/* vertical name */}
                    <span
                      className="font-kanji vertical-text text-[1.2rem] leading-none tracking-[0.05em] transition-colors duration-300 sm:text-[1.5rem]"
                      style={{ color: lit ? "#f0e6d2" : "rgba(240,230,210,0.45)" }}
                    >
                      {v.banner}
                    </span>

                    {/* crest at the foot */}
                    <span
                      className="transition-colors duration-300"
                      style={{ color: lit ? v.accent : "#7a6a48" }}
                    >
                      <VillageCrest type={v.type} className="h-9 w-9 sm:h-12 sm:w-12" ring={false} />
                    </span>

                    {/* frayed bottom edge */}
                    <span
                      className="pointer-events-none absolute -bottom-px left-0 h-2 w-full"
                      style={{
                        background: `#0b0d14`,
                        clipPath:
                          "polygon(0 0,10% 100%,20% 0,30% 100%,40% 0,50% 100%,60% 0,70% 100%,80% 0,90% 100%,100% 0)",
                      }}
                    />
                  </span>

                  <span
                    className="mt-3 text-[10px] uppercase tracking-[0.18em] transition-colors duration-300 sm:text-[11px]"
                    style={{ color: lit ? v.accent : "#6b6350" }}
                  >
                    {v.name.replace("Hidden ", "")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ---- detail panel (opens on click) ---- */}
      <AnimatePresence mode="wait">
        {village && (
          <motion.div
            key={village.type}
            initial={{ opacity: 0, y: 26, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              className="relative mt-14 overflow-hidden border bg-ink p-8 sm:p-10"
              style={{ borderColor: `${village.accent}55` }}
            >
              {/* giant watermark crest */}
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 opacity-[0.07]"
                style={{ color: village.accent }}
              >
                <VillageCrest type={village.type} className="h-full w-full" ring={false} />
              </div>

              <div className="relative grid gap-8 lg:grid-cols-[auto_1fr]">
                {/* left: crest + element */}
                <div className="flex items-center gap-5 lg:flex-col lg:items-start">
                  <span
                    className="grid h-24 w-24 shrink-0 place-items-center border"
                    style={{
                      color: village.accent,
                      borderColor: `${village.accent}66`,
                      boxShadow: `inset 0 0 30px ${village.accent}22`,
                    }}
                  >
                    <VillageCrest type={village.type} className="h-16 w-16" ring={false} />
                  </span>
                  <div className="flex items-center gap-3">
                    <span
                      className="font-kanji grid h-11 w-11 place-items-center text-xl"
                      style={{
                        color: "#f0e6d2",
                        background: village.accent,
                      }}
                    >
                      {village.element.kanji}
                    </span>
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.2em] text-foreground/40">
                        Nature
                      </p>
                      <p className="text-sm font-semibold text-foreground/85">
                        {village.element.label}
                      </p>
                    </div>
                  </div>
                </div>

                {/* right: details */}
                <div>
                  <p
                    className="font-kanji text-sm tracking-[0.3em]"
                    style={{ color: village.accent }}
                  >
                    {village.jp}
                  </p>
                  <h3 className="font-display mt-1 text-3xl font-semibold tracking-wide text-foreground">
                    {village.name}
                  </h3>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-foreground/40">
                    {village.romaji}
                  </p>

                  <div className="rule-gold my-5" />

                  <dl className="mb-5 grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.2em] text-foreground/40">
                        Nation
                      </dt>
                      <dd className="mt-1 text-foreground/80">
                        {village.nation}{" "}
                        <span className="font-kanji text-foreground/40">
                          {village.nationJp}
                        </span>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.2em] text-foreground/40">
                        Leader
                      </dt>
                      <dd className="mt-1 text-foreground/80">{village.kage}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.2em] text-foreground/40">
                        Nature
                      </dt>
                      <dd className="mt-1 text-foreground/80">
                        {village.element.label}{" "}
                        <span className="font-kanji text-foreground/40">
                          {village.element.kanji}
                        </span>
                      </dd>
                    </div>
                  </dl>

                  <p className="text-sm leading-relaxed text-foreground/60">
                    {village.blurb}
                  </p>

                  {/* shinobi of this village */}
                  <p className="mt-7 text-[10px] uppercase tracking-[0.25em] text-foreground/45">
                    Notable Shinobi
                  </p>
                  <div className="mt-3 flex flex-wrap items-end gap-x-5 gap-y-4">
                    {villageSprites.map((c) => (
                      <div key={c.id} className="flex flex-col items-center">
                        <PixelNinja id={c.id} scale={6} anim={c.anim} />
                        <span className="mt-1 text-[9px] tracking-wide text-foreground/55">
                          {c.short ?? c.name.split(" ")[0]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </section>
  );
}
