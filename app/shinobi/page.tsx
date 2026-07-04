import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NinjaBackground from "@/components/NinjaBackground";
import RasenganProvider from "@/components/rasengan/RasenganProvider";
import PixelParade from "@/components/PixelParade";
import CharacterCard from "@/components/pixel/CharacterCard";
import PixelStyles from "@/components/pixel/PixelStyles";
import { BrushStroke } from "@/components/icons";
import { CharMeta, ROSTER } from "@/components/pixel/roster";

export const metadata: Metadata = {
  title: "Shinobi Archive — NARUTO",
  description:
    "Every shinobi in the archive, hand-drawn in pixels.",
};

const TEAMS: { key: CharMeta["team"]; label: string; kanji: string }[] = [
  { key: "Team 7", label: "Team 7", kanji: "第七班" },
  { key: "Konoha", label: "Leaf Genin", kanji: "木ノ葉" },
  { key: "Sand", label: "The Sand", kanji: "砂" },
  { key: "Mist", label: "The Mist", kanji: "霧" },
  { key: "Cloud", label: "The Cloud", kanji: "雲" },
  { key: "Stone", label: "The Stone", kanji: "岩" },
  { key: "Legends", label: "Legends", kanji: "伝説" },
  { key: "Akatsuki", label: "Akatsuki", kanji: "暁" },
];

export default function ShinobiArchive() {
  return (
    <RasenganProvider>
      <NinjaBackground />
      <PixelParade />
      <Navbar />
      <PixelStyles />

      <main className="relative z-10 mx-auto max-w-6xl px-5 pb-16 pt-32">
            {/* header */}
            <div className="text-center">
          <p className="font-kanji text-sm tracking-[0.6em] text-vermillion-bright">
            忍者
          </p>
          <h1 className="font-display mt-3 text-5xl font-semibold uppercase tracking-[0.12em] text-foreground sm:text-6xl">
            Shinobi Archive
          </h1>
          <BrushStroke className="mx-auto mt-4 h-2.5 w-64 text-vermillion/70" />
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-foreground/50">
            Every shinobi in the village, hand-drawn in pixels. Hover any card to
            wake them — and keep an eye on who wanders past the bottom of the page.
          </p>
        </div>

        {/* roster by team */}
        {TEAMS.map((team) => {
          const members = ROSTER.filter((c) => c.team === team.key);
          if (!members.length) return null;
          return (
            <section key={team.key} className="mt-16">
              <div className="mb-6 flex items-center gap-4">
                <span className="hanko h-10 w-10 text-lg">{team.kanji}</span>
                <h2 className="font-display text-2xl font-semibold tracking-wide text-foreground">
                  {team.label}
                </h2>
                <span className="rule-gold flex-1" />
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {members.map((c) => (
                  <CharacterCard key={c.id} c={c} />
                ))}
              </div>
            </section>
          );
        })}

        <div className="mt-16 text-center">
          <Link
            href="/#shinobi"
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
