"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { BrushStroke } from "@/components/icons";
import JutsuAura from "@/components/jutsu/JutsuAura";
import JutsuFX from "@/components/jutsu/JutsuFX";
import { classifyJutsu } from "@/components/jutsu/fx/classify";
import JutsuVfx, { JutsuVfxStyles } from "@/components/jutsu/fx/JutsuVfx";
import PixelNinja from "@/components/pixel/PixelNinja";
import PixelStyles from "@/components/pixel/PixelStyles";
import { ROSTER } from "@/components/pixel/roster";

type MakerTab = "card" | "poster" | "scene";

const TABS: { id: MakerTab; label: string; kanji: string }[] = [
  { id: "card", label: "Ninja Card", kanji: "札" },
  { id: "poster", label: "Team Poster", kanji: "班" },
  { id: "scene", label: "Jutsu Scene", kanji: "術" },
];

const CARD_THEMES = [
  { id: "ember", label: "Leaf Ember", accent: "#ef7d1a" },
  { id: "storm", label: "Storm Blue", accent: "#6f8fda" },
  { id: "bloom", label: "Cherry Bloom", accent: "#e884a3" },
  { id: "sand", label: "Desert Gold", accent: "#d7a13f" },
] as const;

const BACKGROUNDS = [
  {
    id: "shrine",
    label: "Shrine Night",
    css: "radial-gradient(90% 70% at 50% 18%, rgba(244,198,79,0.18), transparent 56%), linear-gradient(160deg, #111827, #1b2437 58%, #0b101d)",
  },
  {
    id: "forest",
    label: "Forest Training",
    css: "radial-gradient(80% 60% at 30% 20%, rgba(79,157,84,0.28), transparent 58%), linear-gradient(160deg, #0f1f17, #1b2437 54%, #0a1018)",
  },
  {
    id: "valley",
    label: "Valley Rain",
    css: "radial-gradient(60% 60% at 72% 18%, rgba(143,184,255,0.22), transparent 58%), linear-gradient(160deg, #111827, #19233c 52%, #0b1020)",
  },
  {
    id: "desert",
    label: "Desert Wind",
    css: "radial-gradient(70% 55% at 50% 22%, rgba(215,161,63,0.28), transparent 58%), linear-gradient(160deg, #20180e, #243044 52%, #111827)",
  },
] as const;

const JUTSU_CHOICES = [
  { name: "Rasengan", performer: "naruto" },
  { name: "Chidori", performer: "sasuke" },
  { name: "Fireball Jutsu", performer: "sasuke" },
  { name: "Sand Coffin", performer: "gaara" },
  { name: "Eight Inner Gates", performer: "guy" },
  { name: "Water Dragon Jutsu", performer: "kakashi" },
  { name: "Shadow Possession", performer: "shikamaru" },
  { name: "Amaterasu", performer: "itachi" },
] as const;

const PICKER_ROSTER = ROSTER.slice(0, 30);

function getShinobi(id: string) {
  return ROSTER.find((c) => c.id === id) ?? ROSTER[0];
}

function Swatches({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {CARD_THEMES.map((theme) => {
        const active = selected === theme.id;
        return (
          <button
            key={theme.id}
            type="button"
            onClick={() => onSelect(theme.id)}
            aria-pressed={active}
            className="flex items-center gap-2 border px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/64 transition-colors"
            style={{
              borderColor: active ? theme.accent : "rgba(122,106,72,0.28)",
              background: active ? `${theme.accent}16` : "rgba(0,0,0,0.2)",
            }}
          >
            <span
              className="h-4 w-4 rounded-[3px] ring-1 ring-black/35"
              style={{ background: theme.accent }}
            />
            {theme.label}
          </button>
        );
      })}
    </div>
  );
}

function BackgroundPicker({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {BACKGROUNDS.map((bg) => {
        const active = selected === bg.id;
        return (
          <button
            key={bg.id}
            type="button"
            onClick={() => onSelect(bg.id)}
            aria-pressed={active}
            className="flex items-center gap-2 border p-2 text-left text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground/64 transition-colors"
            style={{
              borderColor: active ? "var(--vermillion-bright)" : "rgba(122,106,72,0.28)",
              background: active ? "rgba(244,122,32,0.08)" : "rgba(0,0,0,0.18)",
            }}
          >
            <span
              className="h-8 w-8 shrink-0 border border-white/10"
              style={{ background: bg.css }}
            />
            {bg.label}
          </button>
        );
      })}
    </div>
  );
}

function ShinobiPicker({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="grid max-h-56 grid-cols-3 gap-2 overflow-y-auto pr-1 sm:grid-cols-4 lg:grid-cols-3">
      {PICKER_ROSTER.map((c) => {
        const active = selected === c.id;
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => onSelect(c.id)}
            aria-pressed={active}
            className="group border p-2 transition-transform hover:-translate-y-0.5"
            style={{
              borderColor: active ? c.accent : "rgba(122,106,72,0.22)",
              background: active ? `${c.accent}14` : "rgba(0,0,0,0.24)",
            }}
            title={c.name}
          >
            <span className="grid h-14 place-items-end overflow-hidden">
              <PixelNinja id={c.id} scale={3.8} anim={c.anim} active={active} />
            </span>
            <span className="mt-1 block truncate text-center text-[9px] font-semibold text-foreground/65 group-hover:text-foreground">
              {c.short ?? c.name.split(" ")[0]}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function TeamPicker({
  ids,
  onToggle,
}: {
  ids: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <div className="grid max-h-64 grid-cols-3 gap-2 overflow-y-auto pr-1 sm:grid-cols-4 lg:grid-cols-3">
      {PICKER_ROSTER.map((c) => {
        const active = ids.includes(c.id);
        const locked = !active && ids.length >= 5;
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => onToggle(c.id)}
            disabled={locked}
            aria-pressed={active}
            className="group border p-2 transition-transform enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-35"
            style={{
              borderColor: active ? c.accent : "rgba(122,106,72,0.22)",
              background: active ? `${c.accent}14` : "rgba(0,0,0,0.24)",
            }}
            title={c.name}
          >
            <span className="grid h-14 place-items-end overflow-hidden">
              <PixelNinja id={c.id} scale={3.7} anim={c.anim} active={active} />
            </span>
            <span className="mt-1 block truncate text-center text-[9px] font-semibold text-foreground/65 group-hover:text-foreground">
              {c.short ?? c.name.split(" ")[0]}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function MakerExperience() {
  const [tab, setTab] = useState<MakerTab>("card");
  const [cardId, setCardId] = useState("naruto");
  const [cardThemeId, setCardThemeId] = useState("ember");
  const [cardTitle, setCardTitle] = useState("Village-Breaking Promise");
  const [cardQuote, setCardQuote] = useState("I make the road by refusing to quit.");
  const [cardBgId, setCardBgId] = useState("shrine");
  const [teamIds, setTeamIds] = useState<string[]>(["naruto", "sasuke", "sakura", "kakashi"]);
  const [posterBgId, setPosterBgId] = useState("forest");
  const [scenePerformerId, setScenePerformerId] = useState("naruto");
  const [sceneJutsuName, setSceneJutsuName] = useState("Rasengan");
  const [sceneBgId, setSceneBgId] = useState("valley");
  const [firing, setFiring] = useState<ReturnType<typeof classifyJutsu> | null>(null);

  const cardShinobi = getShinobi(cardId);
  const cardTheme = CARD_THEMES.find((t) => t.id === cardThemeId) ?? CARD_THEMES[0];
  const cardBg = BACKGROUNDS.find((bg) => bg.id === cardBgId) ?? BACKGROUNDS[0];
  const posterBg = BACKGROUNDS.find((bg) => bg.id === posterBgId) ?? BACKGROUNDS[0];
  const sceneBg = BACKGROUNDS.find((bg) => bg.id === sceneBgId) ?? BACKGROUNDS[0];
  const scenePerformer = getShinobi(scenePerformerId);
  const sceneSpec = useMemo(
    () => classifyJutsu(sceneJutsuName, scenePerformer.accent),
    [sceneJutsuName, scenePerformer.accent]
  );
  const team = teamIds.map(getShinobi);

  const closeFx = useCallback(() => setFiring(null), []);

  const toggleTeam = (id: string) => {
    setTeamIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 3) return prev;
        return prev.filter((x) => x !== id);
      }
      if (prev.length >= 5) return prev;
      return [...prev, id];
    });
  };

  const chooseJutsu = (name: string, performer: string) => {
    setSceneJutsuName(name);
    setScenePerformerId(performer);
  };

  return (
    <>
      <PixelStyles />
      <JutsuVfxStyles />
      <AnimatePresence>
        {firing && (
          <JutsuFX
            key={`${firing.kind}-${firing.label}`}
            kind={firing.kind}
            kanji={firing.kanji}
            label={firing.label}
            onDone={closeFx}
          />
        )}
      </AnimatePresence>

      <section className="relative mx-auto max-w-6xl px-5 pb-24 pt-32">
        <div className="text-center">
          <p className="font-kanji text-sm tracking-[0.6em] text-vermillion-bright">
            MAKER
          </p>
          <h1 className="font-display mt-3 text-5xl font-semibold uppercase tracking-[0.12em] text-foreground sm:text-6xl">
            Fan Maker
          </h1>
          <BrushStroke className="mx-auto mt-4 h-2.5 w-64 text-vermillion/70" />
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-foreground/50">
            Compose shrine-style fan pieces from the local roster: a card, a
            team poster, or a jutsu scene with a live animation cast.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Maker tools">
          {TABS.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className="flex items-center gap-2 border px-4 py-3 text-xs font-semibold uppercase tracking-[0.22em] transition-colors"
                style={{
                  borderColor: active ? "var(--vermillion-bright)" : "rgba(122,106,72,0.3)",
                  background: active ? "rgba(244,122,32,0.14)" : "rgba(18,19,28,0.74)",
                  color: active ? "var(--vermillion-bright)" : "rgba(240,230,210,0.58)",
                }}
              >
                <span className="font-kanji tracking-normal">{item.kanji}</span>
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[340px_1fr]">
          <aside className="order-2 border border-gold-dim/25 bg-[#141d3a]/74 p-5 lg:order-1">
            {tab === "card" && (
              <div className="space-y-6">
                <ControlGroup title="Shinobi">
                  <ShinobiPicker selected={cardId} onSelect={setCardId} />
                </ControlGroup>
                <ControlGroup title="Theme">
                  <Swatches selected={cardThemeId} onSelect={setCardThemeId} />
                </ControlGroup>
                <ControlGroup title="Title">
                  <input
                    value={cardTitle}
                    onChange={(e) => setCardTitle(e.target.value)}
                    className="w-full border border-gold-dim/30 bg-black/24 px-3 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-vermillion-bright"
                  />
                </ControlGroup>
                <ControlGroup title="Quote">
                  <textarea
                    value={cardQuote}
                    onChange={(e) => setCardQuote(e.target.value)}
                    rows={3}
                    className="w-full resize-none border border-gold-dim/30 bg-black/24 px-3 py-2.5 text-sm leading-relaxed text-foreground outline-none transition-colors focus:border-vermillion-bright"
                  />
                </ControlGroup>
                <ControlGroup title="Background">
                  <BackgroundPicker selected={cardBgId} onSelect={setCardBgId} />
                </ControlGroup>
              </div>
            )}

            {tab === "poster" && (
              <div className="space-y-6">
                <ControlGroup title={`Roster ${teamIds.length}/5`}>
                  <TeamPicker ids={teamIds} onToggle={toggleTeam} />
                </ControlGroup>
                <ControlGroup title="Background">
                  <BackgroundPicker selected={posterBgId} onSelect={setPosterBgId} />
                </ControlGroup>
              </div>
            )}

            {tab === "scene" && (
              <div className="space-y-6">
                <ControlGroup title="Performer">
                  <ShinobiPicker selected={scenePerformerId} onSelect={setScenePerformerId} />
                </ControlGroup>
                <ControlGroup title="Jutsu">
                  <div className="grid gap-2">
                    {JUTSU_CHOICES.map((j) => {
                      const active = sceneJutsuName === j.name;
                      const spec = classifyJutsu(j.name, getShinobi(j.performer).accent);
                      return (
                        <button
                          key={j.name}
                          type="button"
                          onClick={() => chooseJutsu(j.name, j.performer)}
                          aria-pressed={active}
                          className="flex items-center gap-3 border p-3 text-left transition-colors"
                          style={{
                            borderColor: active ? spec.color : "rgba(122,106,72,0.26)",
                            background: active ? `${spec.color}12` : "rgba(0,0,0,0.22)",
                          }}
                        >
                          <JutsuVfx spec={spec} size={34} />
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-semibold text-foreground">
                              {j.name}
                            </span>
                            <span className="text-[10px] uppercase tracking-[0.18em] text-foreground/40">
                              {getShinobi(j.performer).short ?? getShinobi(j.performer).name.split(" ")[0]}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </ControlGroup>
                <ControlGroup title="Background">
                  <BackgroundPicker selected={sceneBgId} onSelect={setSceneBgId} />
                </ControlGroup>
              </div>
            )}
          </aside>

          <section className="order-1 min-h-[620px] border border-gold-dim/25 bg-[#101827]/80 p-4 sm:p-6 lg:order-2">
            {tab === "card" && (
              <div className="grid min-h-[570px] place-items-center">
                <div
                  className="relative aspect-[3/4] w-full max-w-sm overflow-hidden border p-5 text-center shadow-2xl"
                  style={{
                    borderColor: `${cardTheme.accent}80`,
                    background: cardBg.css,
                  }}
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-[0.1] seigaiha"
                    aria-hidden
                  />
                  <div
                    className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl"
                    style={{ background: cardTheme.accent, opacity: 0.34 }}
                  />
                  <div className="relative flex h-full flex-col items-center">
                    <p
                      className="font-kanji text-[11px] uppercase tracking-[0.3em]"
                      style={{ color: cardTheme.accent }}
                    >
                      {cardShinobi.team}
                    </p>
                    <h2 className="font-display mt-2 text-3xl font-semibold tracking-wide text-foreground">
                      {cardShinobi.name}
                    </h2>
                    <div className="mt-5 grid flex-1 place-items-end">
                      <PixelNinja
                        id={cardShinobi.id}
                        scale={12}
                        anim={cardShinobi.anim}
                        active
                      />
                    </div>
                    <div className="mt-5 w-full border-t border-white/15 pt-5">
                      <p
                        className="text-xs font-semibold uppercase tracking-[0.24em]"
                        style={{ color: cardTheme.accent }}
                      >
                        {cardTitle}
                      </p>
                      <p className="mx-auto mt-3 max-w-[17rem] text-sm leading-relaxed text-foreground/70">
                        "{cardQuote}"
                      </p>
                      <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-foreground/42">
                        {cardShinobi.village} - {cardShinobi.jutsu}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {tab === "poster" && (
              <div className="grid min-h-[570px] place-items-center">
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden border p-5 shadow-2xl"
                  style={{ borderColor: "rgba(244,198,79,0.32)", background: posterBg.css }}
                >
                  <div className="pointer-events-none absolute inset-0 opacity-[0.09] seigaiha" />
                  <div className="relative flex h-full flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-kanji text-[10px] uppercase tracking-[0.3em] text-vermillion-bright">
                          TEAM POSTER
                        </p>
                        <h2 className="font-display mt-1 text-3xl font-semibold tracking-wide text-foreground">
                          {team.map((c) => c.short ?? c.name.split(" ")[0]).join(" / ")}
                        </h2>
                      </div>
                      <span className="hanko flex h-12 w-12 items-center justify-center text-[10px]">
                        {team.length}
                      </span>
                    </div>

                    <div className="mt-8 grid flex-1 grid-cols-3 items-end gap-3 sm:grid-cols-5">
                      {team.map((c, index) => (
                        <div key={c.id} className="flex min-w-0 flex-col items-center">
                          <div
                            className="grid h-52 w-full place-items-end overflow-hidden border border-white/10 bg-black/20"
                            style={{
                              boxShadow: `inset 0 -50px 70px -70px ${c.accent}`,
                            }}
                          >
                            <PixelNinja id={c.id} scale={9.5 - index * 0.35} anim={c.anim} active />
                          </div>
                          <p className="mt-3 truncate text-center text-xs font-semibold uppercase tracking-[0.16em] text-foreground/78">
                            {c.short ?? c.name.split(" ")[0]}
                          </p>
                          <p className="mt-1 truncate text-center text-[9px] uppercase tracking-[0.18em] text-foreground/38">
                            {c.team}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                      {[...new Set(team.map((c) => c.village))].map((village) => (
                        <span
                          key={village}
                          className="border border-gold-dim/30 bg-black/18 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-foreground/52"
                        >
                          {village}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {tab === "scene" && (
              <div className="grid min-h-[570px] place-items-center">
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden border shadow-2xl"
                  style={{ borderColor: `${sceneSpec.color}66`, background: sceneBg.css }}
                >
                  <JutsuAura fx={sceneSpec.kind} color={sceneSpec.color} />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(9,12,20,0.92), transparent 48%), radial-gradient(60% 60% at 65% 35%, rgba(255,255,255,0.08), transparent 64%)",
                    }}
                  />
                  <div className="relative flex h-full flex-col justify-between p-6">
                    <div>
                      <p
                        className="font-kanji text-[11px] uppercase tracking-[0.35em]"
                        style={{ color: sceneSpec.color }}
                      >
                        {sceneSpec.label}
                      </p>
                      <h2 className="font-display mt-1 text-4xl font-semibold tracking-wide text-foreground">
                        {sceneJutsuName}
                      </h2>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-foreground/45">
                        Performed by {scenePerformer.name}
                      </p>
                    </div>

                    <div className="flex flex-1 items-end justify-center">
                      <div className="relative grid h-72 w-72 place-items-end">
                        <div
                          className="absolute bottom-5 h-32 w-32 rounded-full blur-3xl"
                          style={{ background: sceneSpec.color, opacity: 0.32 }}
                        />
                        <PixelNinja id={scenePerformer.id} scale={13} anim={scenePerformer.anim} active />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <div className="flex items-center gap-3">
                        <JutsuVfx spec={sceneSpec} size={46} />
                        <span className="font-kanji text-3xl" style={{ color: sceneSpec.color }}>
                          {sceneSpec.kanji}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setFiring(sceneSpec)}
                        className="border px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.24em] transition-colors"
                        style={{
                          borderColor: `${sceneSpec.color}88`,
                          color: sceneSpec.color,
                          background: `${sceneSpec.color}12`,
                        }}
                      >
                        Trigger Preview
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      </section>
    </>
  );
}

function ControlGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-3 flex items-center gap-3">
        <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/45">
          {title}
        </h2>
        <span className="rule-gold flex-1" />
      </div>
      {children}
    </section>
  );
}
