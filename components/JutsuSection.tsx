"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import SealTyper from "./jutsu/SealTyper";
import JutsuFX from "./jutsu/JutsuFX";
import JutsuAura from "./jutsu/JutsuAura";
import type { JutsuKind } from "./jutsu/fx/classify";
import PixelStyles from "./pixel/PixelStyles";
import InkJutsuArt from "./jutsu/InkJutsuArt";
import SketchPortrait, { hasSketchPortrait } from "./jutsu/SketchPortrait";
import { useRasengan } from "./rasengan/RasenganProvider";

const MASTERED_KEY = "naruto-jutsu-mastered";

/** normalise a character name for matching (drop diacritics/case). */
const norm = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

/** pick the most recognisable portrait — prefer a Part II / Shippūden design. */
function pickImage(images: string[]): string | null {
  if (!images?.length) return null;
  return (
    images.find((u) => /Part_II/i.test(u)) ??
    images.find((u) => !/Part_I\b/i.test(u)) ??
    images[0]
  );
}

type Jutsu = {
  name: string;
  kanji: string; // romaji name
  glyph: string; // big kanji shown on the stage
  element: string;
  rank: string;
  desc: string;
  handSigns: string[];
  fx: JutsuKind;
  performer: string; // who performs it on the stage
  /** real (non-pixel) portrait — omit when no art exists; the pixel sprite stands in */
  img?: string;
  /** roster id for the hand-drawn pixel sprite (portrait fallback) */
  sprite: string;
  color: string; // signature chakra colour
};

const JUTSU: Jutsu[] = [
  {
    name: "Shadow Clone Jutsu",
    kanji: "Kage Bunshin no Jutsu",
    glyph: "影分身",
    element: "NINJUTSU",
    rank: "B",
    desc: "Forbidden for a reason: it splits your chakra — and your memories — across every copy. Naruto turned an academy failure into an army.",
    handSigns: ["SNK", "RAM", "BOR"],
    fx: "clone",
    performer: "Naruto Uzumaki",
    img: "/jutsu/naruto.webp",
    sprite: "naruto",
    color: "#ef7d1a",
  },
  {
    name: "Rasengan",
    kanji: "Rasengan",
    glyph: "螺旋丸",
    element: "NINJUTSU",
    rank: "A",
    desc: "The Fourth Hokage's spiralling sphere — pure shape transformation, no hand signs, three years to invent. Chakra ground into a perfect orb.",
    handSigns: ["RBT", "DRG", "SNK"],
    fx: "rasengan",
    performer: "Minato Namikaze",
    img: "/jutsu/minato.webp",
    sprite: "minato",
    color: "#4dc3ff",
  },
  {
    name: "Chidori",
    kanji: "Chidori",
    glyph: "千鳥",
    element: "LIGHTNING",
    rank: "A",
    desc: "A thousand birds screaming in one hand. Kakashi's only original jutsu — deadly in a straight line, blinding without the Sharingan.",
    handSigns: ["OX", "RBT", "MNK"],
    fx: "lightning",
    performer: "Kakashi Hatake",
    img: "/jutsu/kakashi.webp",
    sprite: "kakashi",
    color: "#8fb8ff",
  },
  {
    name: "Fireball Jutsu",
    kanji: "Gōkakyū no Jutsu",
    glyph: "火遁",
    element: "FIRE",
    rank: "C",
    desc: "The Uchiha coming-of-age rite. A clan wasn't considered grown until the river caught the glow of their first fireball.",
    handSigns: ["SNK", "RAM", "MNK", "BOR", "HRS", "TGR"],
    fx: "fire",
    performer: "Sasuke Uchiha",
    img: "/jutsu/sasuke.webp",
    sprite: "sasuke",
    color: "#ff6a2a",
  },
  {
    name: "Summoning Jutsu",
    kanji: "Kuchiyose no Jutsu",
    glyph: "口寄せ",
    element: "SPACE-TIME",
    rank: "C",
    desc: "Blood, contract, palm to earth — and something vast answers. Toads, slugs, snakes, crows: choose your patron carefully.",
    handSigns: ["BOR", "DOG", "BRD", "MNK", "RAM"],
    fx: "summon",
    performer: "Itachi Uchiha",
    img: "/jutsu/itachi.webp",
    sprite: "itachi",
    color: "#c2a35a",
  },
  {
    name: "Transformation Jutsu",
    kanji: "Henge no Jutsu",
    glyph: "変化",
    element: "TRANSFORMATION",
    rank: "E",
    desc: "Academy basics — unless you're Naruto, whose infamous variant has dropped more elite shinobi than most S-ranks.",
    handSigns: ["DOG", "BOR", "SNK"],
    fx: "transform",
    performer: "Naruto Uzumaki",
    img: "/jutsu/naruto.webp",
    sprite: "naruto",
    color: "#c9a8e6",
  },
  {
    name: "Amaterasu",
    kanji: "Amaterasu",
    glyph: "天照",
    element: "BLAZE",
    rank: "S",
    desc: "Black flames born from the Mangekyō Sharingan that burn for seven days and nights — and cannot be put out by water, wind, or prayer.",
    handSigns: ["TGR", "DOG", "RAT"],
    fx: "amaterasu",
    performer: "Itachi Uchiha",
    img: "/jutsu/itachi.webp",
    sprite: "itachi",
    color: "#b81f18",
  },
  {
    name: "Rasenshuriken",
    kanji: "Fūton: Rasenshuriken",
    glyph: "風遁",
    element: "WIND",
    rank: "S",
    desc: "Naruto surpassed his father by finishing what Minato couldn't: nature transformation folded into the Rasengan. It severs chakra at the cellular level.",
    handSigns: ["RAM", "BRD", "SNK"],
    fx: "wind",
    performer: "Naruto Uzumaki",
    img: "/jutsu/naruto.webp",
    sprite: "naruto",
    color: "#7fd4ff",
  },
  {
    name: "Water Dragon Jutsu",
    kanji: "Suiryūdan no Jutsu",
    glyph: "水遁",
    element: "WATER",
    rank: "B",
    desc: "Forty-four hand seals — the most of any known jutsu — and the river rears up as a fanged dragon. Kakashi copied it mid-cast without ever learning it.",
    handSigns: ["OX", "MNK", "RBT", "RAT", "BOR", "BRD"],
    fx: "water",
    performer: "Kakashi Hatake",
    img: "/jutsu/kakashi.webp",
    sprite: "kakashi",
    color: "#3fa0d8",
  },
  {
    name: "Shadow Possession",
    kanji: "Kagemane no Jutsu",
    glyph: "影",
    element: "SHADOW",
    rank: "C",
    desc: "The Nara clan's inheritance: your shadow stretches, touches theirs, and their body is no longer their own. Checkmate declared two hundred moves early.",
    handSigns: ["RAT", "BRD", "OX"],
    fx: "shadow",
    performer: "Shikamaru Nara",
    sprite: "shikamaru",
    color: "#8a76c8",
  },
  {
    name: "Sand Coffin",
    kanji: "Sabaku Kyū",
    glyph: "砂縛",
    element: "SAND",
    rank: "B",
    desc: "The sand moves whether Gaara wills it or not. It wraps, it lifts, it waits for the closing of a hand — Sand Burial follows.",
    handSigns: ["OX", "RBT", "BOR"],
    fx: "sand",
    performer: "Gaara",
    sprite: "gaara",
    color: "#d7a13f",
  },
  {
    name: "Eight Trigrams: 64 Palms",
    kanji: "Hakke Rokujūyon Shō",
    glyph: "柔拳",
    element: "GENTLE FIST",
    rank: "A",
    desc: "Two strikes. Four. Eight, sixteen, thirty-two, sixty-four — every tenketsu sealed shut. The Hyūga see the chakra network itself, and close it like doors.",
    handSigns: ["HRS", "TGR", "RAM"],
    fx: "taijutsu",
    performer: "Neji Hyūga",
    sprite: "neji",
    color: "#b9b3cc",
  },
  {
    name: "Susanoo",
    kanji: "Susanoo",
    glyph: "須佐能乎",
    element: "DŌJUTSU",
    rank: "S",
    desc: "The Tempestuous God of Valour — a colossus of chakra armouring its caster, paid for in the light of the eyes that summon it.",
    handSigns: ["DRG", "SNK", "TGR"],
    fx: "susanoo",
    performer: "Itachi Uchiha",
    img: "/jutsu/itachi.webp",
    sprite: "itachi",
    color: "#7d5fb8",
  },
  {
    name: "Tsukuyomi",
    kanji: "Tsukuyomi",
    glyph: "月読",
    element: "GENJUTSU",
    rank: "S",
    desc: "One glance and you live seventy-two hours of torment in a heartbeat. The moon-reader's world: Itachi decides the time, the place, and the pain.",
    handSigns: ["SNK", "RAT", "DRG"],
    fx: "genjutsu",
    performer: "Itachi Uchiha",
    img: "/jutsu/itachi.webp",
    sprite: "itachi",
    color: "#e04848",
  },
  {
    name: "Kamui",
    kanji: "Kamui",
    glyph: "神威",
    element: "SPACE-TIME",
    rank: "S",
    desc: "The eye that decides what is real. Matter spirals into another dimension — or the caster does, letting every attack pass through empty air.",
    handSigns: ["RAT", "DRG", "MNK"],
    fx: "kamui",
    performer: "Obito Uchiha",
    sprite: "obito",
    color: "#8a6ad0",
  },
  {
    name: "Earth-Style Wall",
    kanji: "Doton: Doryūheki",
    glyph: "土遁",
    element: "EARTH",
    rank: "B",
    desc: "Spit earth, raise a rampart. The Third Hokage stopped a rampaging bijū with the ground itself — the Will of Fire, cast in stone.",
    handSigns: ["TGR", "HRS", "SNK"],
    fx: "earth",
    performer: "Hiruzen Sarutobi",
    sprite: "hiruzen",
    color: "#b08350",
  },
  {
    name: "Eight Inner Gates",
    kanji: "Hachimon Tonkō",
    glyph: "八門",
    element: "TAIJUTSU",
    rank: "S",
    desc: "No genjutsu, no ninjutsu — just eight locks on the human body, and the courage to open them. At the eighth gate, Guy cracked the sky.",
    handSigns: ["TGR", "RAM", "HRS"],
    fx: "taijutsu",
    performer: "Might Guy",
    sprite: "guy",
    color: "#3f8f45",
  },
];

export default function JutsuSection() {
  const [active, setActive] = useState(0);
  const [casting, setCasting] = useState(false);
  const [firing, setFiring] = useState<Jutsu | null>(null);
  const [mastered, setMastered] = useState<Set<string>>(new Set());
  const [imgError, setImgError] = useState<Record<string, boolean>>({});
  const [apiImg, setApiImg] = useState<Record<string, string>>({});
  const { launchAt } = useRasengan();

  const j = JUTSU[active];
  const isMastered = mastered.has(j.name);

  // real character portraits from the bundled dattebayo dataset (same source the
  // rest of the app uses). Resolved once, keyed by each jutsu's performer.
  useEffect(() => {
    let alive = true;
    fetch("/characters.json")
      .then((r) => r.json())
      .then((list: { name?: string; images?: string[] }[]) => {
        if (!alive) return;
        const byName: Record<string, string> = {};
        for (const c of list) {
          if (c?.name && c.images?.length) {
            const img = pickImage(c.images);
            if (img) byName[norm(c.name)] = img;
          }
        }
        const out: Record<string, string> = {};
        for (const item of JUTSU) {
          const hit = byName[norm(item.performer)];
          if (hit) out[item.performer] = hit;
        }
        setApiImg(out);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  // prefer curated local art, then the API portrait; SVG is only a stand-in
  // while the fetch is in flight or if a name can't be matched.
  const curatedSrc = j.img && !imgError[j.img] ? j.img : null;
  const apiSrc = apiImg[j.performer];
  const photoSrc = curatedSrc ?? (apiSrc && !imgError[apiSrc] ? apiSrc : null);
  const photoIsApi = !curatedSrc && !!photoSrc;

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(MASTERED_KEY);
        if (raw) setMastered(new Set(JSON.parse(raw) as string[]));
      } catch {
        /* ignore */
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const master = (name: string) => {
    setMastered((prev) => {
      if (prev.has(name)) return prev;
      const next = new Set(prev);
      next.add(name);
      try {
        window.localStorage.setItem(MASTERED_KEY, JSON.stringify([...next]));
      } catch {}
      return next;
    });
  };

  const select = (i: number) => {
    setActive(i);
    setCasting(false);
  };

  const shakeTarget = (el: HTMLElement) => {
    el.classList.remove("hit-shake");
    void el.offsetWidth;
    el.classList.add("hit-shake");
    window.setTimeout(() => el.classList.remove("hit-shake"), 450);
  };

  const selectWithRasengan = (e: MouseEvent<HTMLButtonElement>, i: number) => {
    const target = e.currentTarget;
    launchAt(target, () => {
      shakeTarget(target);
      select(i);
    });
  };

  const castWithRasengan = (e: MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    launchAt(target, () => {
      shakeTarget(target);
      setCasting(true);
    });
  };

  return (
    <section id="jutsu" className="relative z-10 mx-auto max-w-6xl px-5 py-28">
      <PixelStyles />
      {/* ink/posterize filter that turns the real art into a hand-drawn sketch */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id="jutsu-ink" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 1 0"
          />
          <feComponentTransfer>
            <feFuncR type="discrete" tableValues="0.04 0.13 0.22 0.31 0.41 0.52 0.63 0.74 0.86 1" />
            <feFuncG type="discrete" tableValues="0.04 0.13 0.22 0.31 0.41 0.52 0.63 0.74 0.86 1" />
            <feFuncB type="discrete" tableValues="0.04 0.13 0.22 0.31 0.41 0.52 0.63 0.74 0.86 1" />
          </feComponentTransfer>
        </filter>
      </svg>

      <SectionTitle
        kanji="JUTSU"
        title="The Jutsu"
        sub="Watch a master perform it — then weave the seals: type the sequence fast before the chakra runs out."
      />

      <AnimatePresence>
        {firing && (
          <JutsuFX
            key={firing.name}
            kind={firing.fx}
            kanji={firing.glyph}
            label={firing.name}
            onDone={() => setFiring(null)}
          />
        )}
      </AnimatePresence>

      <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.5fr]">
        {/* ---- selector list ---- */}
        <div className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {JUTSU.map((item, i) => {
            const isActive = i === active;
            return (
              <button
                key={item.name}
                type="button"
                data-rasengan-target
                onClick={(e) => selectWithRasengan(e, i)}
                className="group relative flex min-w-[200px] shrink-0 items-center gap-3 border p-3.5 text-left transition-all duration-300 lg:min-w-0"
                style={{
                  borderColor: isActive ? item.color : "rgba(122,106,72,0.22)",
                  background: isActive ? `${item.color}12` : "rgba(18,19,28,0.7)",
                  boxShadow: isActive ? `inset 3px 0 0 ${item.color}` : "none",
                }}
              >
                <span
                  className="font-kanji grid h-11 w-11 shrink-0 place-items-center rounded text-base font-semibold"
                  style={{
                    color: isActive ? "#100c06" : item.color,
                    background: isActive ? item.color : `${item.color}1a`,
                    border: `1px solid ${item.color}55`,
                  }}
                >
                  {item.rank}
                </span>
                <span className="min-w-0">
                  <span className="font-display block truncate text-sm font-semibold tracking-wide text-foreground">
                    {item.name}
                  </span>
                  <span className="font-kanji block truncate text-[10px] uppercase tracking-[0.2em] text-foreground/40">
                    {item.element}
                  </span>
                </span>
                {mastered.has(item.name) && (
                  <span
                    className="font-kanji ml-auto hidden shrink-0 rounded-sm border px-1 text-[8px] leading-tight lg:block"
                    style={{ borderColor: `${item.color}99`, color: item.color }}
                  >
                    MASTER
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ---- performance stage ---- */}
        <div
          className="relative overflow-hidden rounded-2xl border"
          style={{ borderColor: `${j.color}44`, minHeight: 520 }}
        >
          {/* element glow */}
          <div
            className="pointer-events-none absolute inset-0 transition-colors duration-500"
            style={{
              background: `radial-gradient(120% 90% at 70% 20%, ${j.color}22, transparent 55%), radial-gradient(80% 60% at 50% 110%, ${j.color}1f, transparent 60%), #141d3a`,
            }}
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={j.name}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="absolute inset-0"
            >
              {/* the character — real art when it exists, otherwise a composed
                  hand-inked illustration built around the pixel performer */}
              {photoSrc ? (
                <img
                  src={photoSrc}
                  alt={j.performer}
                  onError={() => setImgError((e) => ({ ...e, [photoSrc]: true }))}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{
                    objectPosition: photoIsApi ? "center 12%" : "center 20%",
                    filter: photoIsApi
                      ? "url(#jutsu-ink) contrast(1.04) brightness(1.0) saturate(0.9)"
                      : "url(#jutsu-ink) contrast(1.12) brightness(1.05)",
                  }}
                />
              ) : hasSketchPortrait(j.sprite) ? (
                <SketchPortrait sprite={j.sprite} />
              ) : (
                <InkJutsuArt glyph={j.glyph} color={j.color} sprite={j.sprite} performer={j.performer} />
              )}
              {/* duotone ink wash in the jutsu's colour */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{ background: j.color, mixBlendMode: "soft-light", opacity: 0.72 }}
              />
              {/* manga screentone dots */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage: "radial-gradient(rgba(0,0,0,0.5) 0.7px, transparent 1px)",
                  backgroundSize: "3px 3px",
                  mixBlendMode: "multiply",
                  opacity: 0.1,
                }}
              />
              {/* legibility vignette */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{ background: "radial-gradient(120% 90% at 50% 5%, transparent 42%, rgba(6,7,12,0.55) 100%)" }}
              />
              {/* signature jutsu effect on top */}
              <JutsuAura fx={j.fx} color={j.color} />
            </motion.div>
          </AnimatePresence>

          {/* top-left meta */}
          <div className="pointer-events-none absolute left-5 top-5">
            <p className="font-display text-3xl font-bold leading-none" style={{ color: j.color }}>
              {j.glyph}
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-foreground/50">
              {j.element} · RANK {j.rank}
            </p>
            {isMastered && (
              <span
                className="font-kanji mt-2 inline-block rounded-sm border px-1.5 py-0.5 text-[9px] tracking-wider"
                style={{ borderColor: j.color, color: j.color }}
              >
                ✦ MASTERED
              </span>
            )}
          </div>

          {/* bottom info + cast controls (scrim for legibility) */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101830] via-[#101830f0] to-transparent p-5 pt-16">
            <div className="flex items-end justify-between gap-4">
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-semibold tracking-wide text-foreground">
                  {j.name}
                </h3>
                <p className="font-kanji mt-0.5 text-xs text-foreground/45">{j.kanji}</p>
              </div>
              <p className="shrink-0 text-right text-[10px] uppercase tracking-[0.2em] text-foreground/45">
                Performed by
                <span className="mt-0.5 block font-semibold" style={{ color: j.color }}>
                  {j.performer}
                </span>
              </p>
            </div>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/60">{j.desc}</p>

            {casting ? (
              <SealTyper
                accent={j.color}
                onComplete={() => {
                  setFiring(j);
                  master(j.name);
                  setCasting(false);
                }}
              />
            ) : (
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  data-rasengan-target
                  onClick={castWithRasengan}
                  className="rounded border px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.28em] transition-colors"
                  style={{ borderColor: `${j.color}88`, color: j.color, background: `${j.color}14` }}
                >
                  Cast Jutsu · Weave the Seals
                </button>
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] uppercase tracking-[0.25em] text-foreground/35">
                    Seals
                  </span>
                  {j.handSigns.map((s, k) => (
                    <span
                      key={k}
                      className="font-kanji grid h-6 place-items-center border border-gold-dim/40 px-1.5 text-[9px] text-foreground/70"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
