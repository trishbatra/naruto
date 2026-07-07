"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import JutsuFX from "@/components/jutsu/JutsuFX";
import type { JutsuKind } from "@/components/jutsu/fx/classify";
import PixelNinja from "@/components/pixel/PixelNinja";
import PixelStyles from "@/components/pixel/PixelStyles";
import { ROSTER } from "@/components/pixel/roster";
import { BrushStroke } from "@/components/icons";
import { playSealTick } from "@/components/rasengan/sound";

type StoryPanel = {
  title: string;
  text: string;
  cast: string[];
  fx: JutsuKind;
  glyph: string;
  label: string;
};

type StoryChoice = {
  label: string;
  line: string;
  emphasis: string;
};

type StoryChapter = {
  id: string;
  eyebrow: string;
  title: string;
  accent: string;
  stamp: string;
  panels: StoryPanel[];
  choices: StoryChoice[];
};

const CHAPTERS: StoryChapter[] = [
  {
    id: "promise",
    eyebrow: "Chapter 01",
    title: "Naruto's Promise",
    accent: "#ef7d1a",
    stamp: "PROMISE",
    panels: [
      {
        title: "The outcast",
        text: "A noisy kid stands where everyone can see him, daring the village to look back.",
        cast: ["naruto"],
        fx: "clone",
        glyph: "影",
        label: "A voice appears",
      },
      {
        title: "The headband",
        text: "One teacher's trust turns a prankster into a shinobi with a name to protect.",
        cast: ["naruto", "hiruzen"],
        fx: "clone",
        glyph: "忍",
        label: "First bond",
      },
      {
        title: "The vow",
        text: "He does not ask for an easier road. He promises to become someone nobody can ignore.",
        cast: ["naruto", "minato"],
        fx: "rasengan",
        glyph: "螺旋",
        label: "Promise made",
      },
    ],
    choices: [
      {
        label: "Answer with a grin",
        line: "The panel brightens; Naruto meets doubt with a grin sharp enough to cut through it.",
        emphasis: "Hope rises",
      },
      {
        label: "Clench the headband",
        line: "The ink tightens around the headband, turning the promise into something sworn.",
        emphasis: "Resolve hardens",
      },
    ],
  },
  {
    id: "team-7",
    eyebrow: "Chapter 02",
    title: "Team 7",
    accent: "#6f8fda",
    stamp: "TEAM 7",
    panels: [
      {
        title: "Three rookies",
        text: "Naruto, Sasuke, and Sakura arrive with different dreams and the same impossible test.",
        cast: ["naruto", "sasuke", "sakura"],
        fx: "clone",
        glyph: "七",
        label: "Team formed",
      },
      {
        title: "The bell test",
        text: "Kakashi turns a simple exercise into a lesson: a shinobi who abandons friends loses more than a mission.",
        cast: ["naruto", "sasuke", "sakura", "kakashi"],
        fx: "lightning",
        glyph: "鈴",
        label: "Bell test",
      },
      {
        title: "A shared path",
        text: "Rivalry, care, and stubborn faith begin moving under one banner.",
        cast: ["naruto", "sasuke", "sakura", "kakashi"],
        fx: "rasengan",
        glyph: "絆",
        label: "Bond",
      },
    ],
    choices: [
      {
        label: "Reach for the bell",
        line: "The next frame leans into action; everyone lunges before the lesson catches up.",
        emphasis: "Motion lines",
      },
      {
        label: "Share the meal",
        line: "The camera settles on the quiet rule they break together, and the team finally begins.",
        emphasis: "Soft focus",
      },
    ],
  },
  {
    id: "chunin",
    eyebrow: "Chapter 03",
    title: "Chunin Exams",
    accent: "#d7a13f",
    stamp: "EXAMS",
    panels: [
      {
        title: "Written pressure",
        text: "The room feels like a trap before anyone throws a kunai.",
        cast: ["naruto", "sakura", "shikamaru"],
        fx: "genjutsu",
        glyph: "試",
        label: "Exam begins",
      },
      {
        title: "Forest of Death",
        text: "Trust is tested in the dark, where every branch could hide an enemy.",
        cast: ["sasuke", "sakura", "orochimaru"],
        fx: "summon",
        glyph: "森",
        label: "Forest",
      },
      {
        title: "Arena sparks",
        text: "Lee's speed, Gaara's sand, and Naruto's nerve turn the exams into legend.",
        cast: ["rocklee", "gaara", "naruto"],
        fx: "sand",
        glyph: "砂",
        label: "Arena",
      },
    ],
    choices: [
      {
        label: "Hold the line",
        line: "The frame steadies on courage under pressure; nobody knows enough, but they stand anyway.",
        emphasis: "Steady frame",
      },
      {
        label: "Break through",
        line: "The gutters crack with impact as raw effort forces the exam to answer back.",
        emphasis: "Impact burst",
      },
    ],
  },
  {
    id: "valley",
    eyebrow: "Chapter 04",
    title: "Valley of the End",
    accent: "#8fb8ff",
    stamp: "VALLEY",
    panels: [
      {
        title: "Rain on stone",
        text: "Two friends stand between old statues, carrying every word they could not say.",
        cast: ["naruto", "sasuke"],
        fx: "water",
        glyph: "終",
        label: "Valley",
      },
      {
        title: "Rasengan and Chidori",
        text: "Blue light meets lightning, not to change fate here, but to show how far apart they have drifted.",
        cast: ["naruto", "sasuke"],
        fx: "lightning",
        glyph: "雷",
        label: "Clash",
      },
      {
        title: "The hand that reaches",
        text: "The canon road remains. The tribute frame lingers on the hand still trying to reach.",
        cast: ["naruto", "sasuke", "kakashi"],
        fx: "rasengan",
        glyph: "絆",
        label: "Still connected",
      },
    ],
    choices: [
      {
        label: "Call his name",
        line: "The lettering grows larger, as if the whole valley echoes a name that refuses to vanish.",
        emphasis: "Echo lettering",
      },
      {
        label: "Reach forward",
        line: "The panel crops tighter on Naruto's hand; the outcome stays canon, but the refusal to give up becomes louder.",
        emphasis: "Close crop",
      },
    ],
  },
  {
    id: "will-fire",
    eyebrow: "Chapter 05",
    title: "The Will of Fire",
    accent: "#ff6a3d",
    stamp: "FIRE",
    panels: [
      {
        title: "Names carried forward",
        text: "Teachers, rivals, parents, and comrades become the heat behind the next step.",
        cast: ["hiruzen", "jiraiya", "minato"],
        fx: "fire",
        glyph: "火",
        label: "Will of Fire",
      },
      {
        title: "A village is family",
        text: "The idea is not soft. It asks every generation to protect the one after it.",
        cast: ["tsunade", "kakashi", "hashirama"],
        fx: "earth",
        glyph: "葉",
        label: "Konoha",
      },
      {
        title: "The road continues",
        text: "Naruto's story becomes a torch, and the shrine leaves it burning.",
        cast: ["naruto", "sasuke", "sakura", "kakashi"],
        fx: "wind",
        glyph: "道",
        label: "The way",
      },
    ],
    choices: [
      {
        label: "Protect the next leaf",
        line: "The final scroll glows at the edges; legacy becomes an action, not a title.",
        emphasis: "Warm glow",
      },
      {
        label: "Keep walking",
        line: "The camera pulls back from the shrine path, leaving the road open beyond the last frame.",
        emphasis: "Wide frame",
      },
    ],
  },
];

type FxState = {
  kind: JutsuKind;
  glyph: string;
  label: string;
} | null;

function nameFor(id: string) {
  return ROSTER.find((c) => c.id === id)?.name ?? id;
}

export default function StoryExperience() {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [panelIndex, setPanelIndex] = useState(0);
  const [choices, setChoices] = useState<Record<string, number>>({});
  const [fx, setFx] = useState<FxState>(null);

  const chapter = CHAPTERS[chapterIndex];
  const panel = chapter.panels[panelIndex];
  const choiceIndex = choices[chapter.id] ?? 0;
  const activeChoice = chapter.choices[choiceIndex];

  const chapterMeta = useMemo(
    () => ({
      progress: `${chapterIndex + 1}`.padStart(2, "0"),
      total: `${CHAPTERS.length}`.padStart(2, "0"),
    }),
    [chapterIndex]
  );

  const closeFx = useCallback(() => setFx(null), []);

  const selectChapter = (index: number) => {
    setChapterIndex(index);
    setPanelIndex(0);
  };

  const choose = (index: number) => {
    setChoices((prev) => ({ ...prev, [chapter.id]: index }));
    playSealTick(index);
  };

  const replay = () => {
    setFx({ kind: panel.fx, glyph: panel.glyph, label: panel.label });
  };

  const nextPanel = () => {
    if (panelIndex < chapter.panels.length - 1) {
      setPanelIndex((i) => i + 1);
      return;
    }
    selectChapter((chapterIndex + 1) % CHAPTERS.length);
  };

  return (
    <>
      <PixelStyles />
      <AnimatePresence>
        {fx && (
          <JutsuFX
            key={`${fx.kind}-${fx.label}`}
            kind={fx.kind}
            kanji={fx.glyph}
            label={fx.label}
            onDone={closeFx}
          />
        )}
      </AnimatePresence>

      <section className="relative mx-auto max-w-6xl px-5 pb-24 pt-32">
        <div className="text-center">
          <p className="font-kanji text-sm tracking-[0.6em] text-vermillion-bright">
            STORY
          </p>
          <h1 className="font-display mt-3 text-5xl font-semibold uppercase tracking-[0.12em] text-foreground sm:text-6xl">
            Manga Scroll
          </h1>
          <BrushStroke className="mx-auto mt-4 h-2.5 w-64 text-vermillion/70" />
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-foreground/50">
            Five tribute chapters told as animated panels. Choices change the
            next line and visual emphasis while the canon road remains intact.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[240px_1fr]">
          <nav aria-label="Story chapters" className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {CHAPTERS.map((item, index) => {
              const active = index === chapterIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectChapter(index)}
                  aria-pressed={active}
                  className="min-w-[190px] border p-4 text-left transition-all lg:min-w-0"
                  style={{
                    borderColor: active ? item.accent : "rgba(122,106,72,0.28)",
                    background: active ? `${item.accent}14` : "rgba(18,19,28,0.72)",
                    boxShadow: active ? `inset 3px 0 0 ${item.accent}` : "none",
                  }}
                >
                  <span className="font-kanji text-[10px] uppercase tracking-[0.28em] text-foreground/40">
                    {item.eyebrow}
                  </span>
                  <span className="font-display mt-2 block text-lg font-semibold tracking-wide text-foreground">
                    {item.title}
                  </span>
                  <span
                    className="mt-3 inline-flex border px-2 py-1 text-[9px] uppercase tracking-[0.18em]"
                    style={{ borderColor: `${item.accent}66`, color: item.accent }}
                  >
                    {item.stamp}
                  </span>
                </button>
              );
            })}
          </nav>

          <div
            className="relative overflow-hidden border bg-[#151011] p-3 shadow-2xl sm:p-5"
            style={{ borderColor: `${chapter.accent}55` }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "radial-gradient(currentColor 0.8px, transparent 0.8px)",
                backgroundSize: "5px 5px",
                color: chapter.accent,
              }}
            />

            <div className="relative border border-paper-ink/15 bg-paper p-4 text-paper-ink sm:p-6">
              <div className="flex flex-col gap-4 border-b border-paper-ink/15 pb-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-kanji text-[11px] uppercase tracking-[0.3em] text-paper-ink/45">
                    Scroll {chapterMeta.progress}/{chapterMeta.total}
                  </p>
                  <h2 className="font-display mt-1 text-3xl font-semibold uppercase tracking-[0.1em] sm:text-4xl">
                    {chapter.title}
                  </h2>
                </div>
                <span
                  className="font-kanji inline-flex h-12 min-w-12 items-center justify-center border-2 px-3 text-[10px] uppercase tracking-[0.18em]"
                  style={{ borderColor: chapter.accent, color: chapter.accent }}
                >
                  {activeChoice.emphasis}
                </span>
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-3">
                {chapter.panels.map((item, index) => {
                  const active = index === panelIndex;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setPanelIndex(index)}
                      aria-pressed={active}
                      className="group relative min-h-[300px] overflow-hidden border-2 bg-[#f5ead2] p-4 text-left transition-transform hover:-translate-y-0.5"
                      style={{
                        borderColor: active ? chapter.accent : "rgba(42,33,26,0.42)",
                        boxShadow: active ? `0 10px 26px -18px ${chapter.accent}` : "none",
                      }}
                    >
                      <span className="absolute inset-0 opacity-[0.08] seigaiha" />
                      <span
                        className="pointer-events-none absolute -right-14 -top-16 h-40 w-40 rounded-full blur-2xl"
                        style={{
                          background: active ? chapter.accent : "#2a211a",
                          opacity: active ? 0.35 : 0.12,
                        }}
                      />
                      <span className="font-kanji relative text-[10px] uppercase tracking-[0.25em] text-paper-ink/45">
                        Panel {index + 1}
                      </span>
                      <h3 className="font-display relative mt-2 text-xl font-semibold tracking-wide">
                        {item.title}
                      </h3>
                      <p className="relative mt-2 text-sm leading-relaxed text-paper-ink/68">
                        {item.text}
                      </p>

                      <div className="absolute inset-x-3 bottom-4 flex items-end justify-center gap-2">
                        {item.cast.map((id, castIndex) => {
                          const meta = ROSTER.find((c) => c.id === id);
                          return (
                            <motion.span
                              key={`${item.title}-${id}`}
                              initial={{ opacity: 0, y: 22, scale: 0.9 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{ delay: active ? castIndex * 0.08 : 0, duration: 0.35 }}
                              className="drop-shadow-[0_10px_8px_rgba(42,33,26,0.35)]"
                              title={nameFor(id)}
                            >
                              <PixelNinja
                                id={id}
                                scale={active ? 5.1 : 4.1}
                                active={active}
                                anim={meta?.anim ?? "calm"}
                              />
                            </motion.span>
                          );
                        })}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 grid gap-4 border-t border-paper-ink/15 pt-5 lg:grid-cols-[1fr_auto]">
                <motion.p
                  key={`${chapter.id}-${choiceIndex}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="min-h-[3rem] text-base leading-relaxed text-paper-ink/75"
                  aria-live="polite"
                >
                  {activeChoice.line}
                </motion.p>

                <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                  {chapter.choices.map((choice, index) => {
                    const active = index === choiceIndex;
                    return (
                      <button
                        key={choice.label}
                        type="button"
                        onClick={() => choose(index)}
                        aria-pressed={active}
                        className="border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors"
                        style={{
                          borderColor: active ? chapter.accent : "rgba(42,33,26,0.3)",
                          background: active ? `${chapter.accent}22` : "transparent",
                          color: active ? "#1d130a" : "rgba(42,33,26,0.64)",
                        }}
                      >
                        {choice.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={replay}
                  className="border px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.24em] transition-colors"
                  style={{
                    borderColor: `${chapter.accent}88`,
                    color: chapter.accent,
                    background: `${chapter.accent}10`,
                  }}
                >
                  Replay Jutsu
                </button>
                <button
                  type="button"
                  onClick={nextPanel}
                  className="border border-paper-ink/30 bg-paper-ink px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-paper transition-colors hover:bg-[#3a2b20]"
                >
                  Next Frame
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
