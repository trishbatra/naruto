"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NinjaBackground from "@/components/NinjaBackground";
import RasenganProvider from "@/components/rasengan/RasenganProvider";
import PixelStyles from "@/components/pixel/PixelStyles";
import { BrushStroke } from "@/components/icons";

const GAMES = [
  {
    href: "/games/quiz",
    kanji: "識",
    title: "Guess the Shinobi",
    blurb: "Name the ninja from their jutsu, village, or silhouette. Beat the clock, build streaks.",
  },
  {
    href: "/games/duel",
    kanji: "闘",
    title: "Ninja Duel",
    blurb: "Pick a fighter and trade jutsu turn-by-turn. Strike, guard, focus — outlast your rival.",
  },
  {
    href: "/games/ramen",
    kanji: "麺",
    title: "Ichiraku Ramen Rush",
    blurb: "Mash to out-eat your rival before the timer runs out. Fastest chopsticks in the Leaf win.",
  },
  {
    href: "/games/signs",
    kanji: "印",
    title: "Weave the Signs",
    blurb: "Memorise the hand-seal chain and weave it back. One slip and the jutsu fizzles.",
  },
  {
    href: "/games/clones",
    kanji: "影",
    title: "Shadow Clone Smash",
    blurb: "Smash the shadow clones before they vanish — but never hit the real ninja.",
  },
  {
    href: "/games/kunai",
    kanji: "刃",
    title: "Kunai Reaction",
    blurb: "Tap the instant the ring hits the gold. Perfect throws build streaks; misses cost a life.",
  },
  {
    href: "/games/clash",
    kanji: "衝",
    title: "Jutsu Clash",
    blurb: "Mash rapidly to win the ultimate chakra tug-of-war against your rival.",
  },
  {
    href: "/games/sage",
    kanji: "仙",
    title: "Sage Mode Balance",
    blurb: "Balance nature energy to achieve Sage Mode. Don't fall out of control or you'll turn to stone.",
  },
  {
    href: "/games/scrollmatch",
    kanji: "術",
    title: "Scroll Match",
    blurb: "Match elemental scrolls of Fire, Water, Earth, Lightning, and Wind to clear the grid.",
  },
  {
    href: "/games/wallrun",
    kanji: "走",
    title: "Shinobi Wall Run",
    blurb: "Run up giant trees, dodge hazards, and collect chakra scrolls for invincibility.",
  },
  {
    href: "/games/defense",
    kanji: "召",
    title: "Summoning Sealing Defense",
    blurb: "Summon Toads and place traps to defend the village gate from incoming rogue beasts.",
  },
];

export default function GamesHub() {
  return (
    <RasenganProvider>
      <NinjaBackground />
      <Navbar />
      <PixelStyles />

      <main className="relative z-10 mx-auto max-w-5xl px-5 pb-24 pt-32">
        <div className="text-center">
          <p className="font-kanji text-sm tracking-[0.6em] text-vermillion-bright">PLAY</p>
          <h1 className="font-display mt-3 text-5xl font-semibold uppercase tracking-[0.12em] text-foreground sm:text-6xl">
            Training Grounds
          </h1>
          <BrushStroke className="mx-auto mt-4 h-2.5 w-64 text-vermillion/70" />
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-foreground/50">
            Six quick games from the Hidden Leaf. Test your shinobi knowledge, settle a duel,
            out-eat a rival at Ichiraku, weave hand seals, smash shadow clones, or land the
            perfect kunai throw.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {GAMES.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              data-rasengan-target
              className="group flex flex-col rounded-2xl border border-gold-dim/25 bg-[#182242]/70 p-6 transition-all hover:-translate-y-1 hover:border-vermillion-bright"
            >
              <span className="hanko flex h-12 w-12 items-center justify-center text-lg">{g.kanji}</span>
              <h2 className="font-display mt-4 text-xl font-semibold tracking-wide text-foreground">
                {g.title}
              </h2>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-foreground/50">{g.blurb}</p>
              <span className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-vermillion-bright/80 transition-colors group-hover:text-vermillion-bright">
                Play →
              </span>
            </Link>
          ))}
        </div>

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
