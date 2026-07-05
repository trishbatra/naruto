"use client";

import { useEffect, useMemo, useState } from "react";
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

const PAGE = 20; // cards revealed per "load more"

function apiCharToMeta(apiChar: any): CharMeta & { _details?: any } {
  const sName = apiChar.name.toLowerCase();
  // Check if character already exists locally in high quality
  const local = ROSTER.find(
    (c) => c.name.toLowerCase() === sName || c.short?.toLowerCase() === sName
  );
  if (local) return { ...local, _details: apiChar };

  const village = apiChar.personal?.affiliation
    ? Array.isArray(apiChar.personal.affiliation)
      ? apiChar.personal.affiliation[0]
      : apiChar.personal.affiliation
    : "Independent";

  let accent = "#c2a35a";
  const vilLower = village.toLowerCase();
  if (vilLower.includes("leaf") || vilLower.includes("konoha")) accent = "#4f9d54";
  else if (vilLower.includes("sand") || vilLower.includes("suna")) accent = "#d7a13f";
  else if (vilLower.includes("mist") || vilLower.includes("kiri")) accent = "#3fa6a6";
  else if (vilLower.includes("cloud") || vilLower.includes("kumo")) accent = "#7d88d6";
  else if (vilLower.includes("stone") || vilLower.includes("iwa")) accent = "#bb8353";
  else if (vilLower.includes("akatsuki")) accent = "#ff3333";

  return {
    id: String(apiChar.id) as any,
    name: apiChar.name,
    jp: apiChar.name,
    village: village,
    team:
      (apiChar.personal?.team &&
        (Array.isArray(apiChar.personal.team)
          ? apiChar.personal.team[0]
          : apiChar.personal.team)) ||
      "Shinobi",
    jutsu: (apiChar.jutsu && apiChar.jutsu[0]) || "Taijutsu",
    accent: accent,
    anim: "calm",
    _details: apiChar,
  };
}

export default function ShinobiArchive() {
  // the entire roster is stored locally so nothing is ever missing; the live
  // API is only a fallback if the local snapshot can't be loaded.
  const [all, setAll] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [visible, setVisible] = useState(PAGE);

  // load the complete local snapshot once (API fallback on failure)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        let chars: any[];
        const localRes = await fetch("/characters.json");
        if (localRes.ok) {
          chars = await localRes.json();
        } else {
          const apiRes = await fetch(
            "https://dattebayo-api.onrender.com/characters?limit=1500"
          );
          if (!apiRes.ok) throw new Error();
          chars = (await apiRes.json()).characters || [];
        }
        if (!cancelled) setAll(chars);
      } catch {
        if (!cancelled) setError("Scroll archive load failed. Please refresh or try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // instant, complete search across every stored character
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return all;
    return all.filter((c) => String(c.name).toLowerCase().includes(q));
  }, [all, searchQuery]);

  // reset the reveal window whenever the query changes
  useEffect(() => {
    setVisible(PAGE);
  }, [searchQuery]);

  const shown = filtered.slice(0, visible);
  const hasMore = visible < filtered.length;

  return (
    <RasenganProvider>
      <NinjaBackground />
      <PixelParade />
      <Navbar />
      <PixelStyles />

      <main className="relative z-10 mx-auto max-w-6xl px-5 pb-16 pt-32">
        {/* header */}
        <div className="text-center">
          <p className="font-kanji text-sm tracking-[0.6em] text-vermillion-bright">NINJA</p>
          <h1 className="font-display mt-3 text-5xl font-semibold uppercase tracking-[0.12em] text-foreground sm:text-6xl">
            Shinobi Archive
          </h1>
          <BrushStroke className="mx-auto mt-4 h-2.5 w-64 text-vermillion/70" />
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-foreground/50">
            Unravel the scrolls of{" "}
            <span className="text-foreground/80">
              all {all.length ? all.length.toLocaleString() : "1,400+"}
            </span>{" "}
            characters of the ninja world. Click any card to inspect their chakra natures,
            jutsu lists, and lineage.
          </p>

          {/* Search box */}
          <div className="mt-8 max-w-md mx-auto relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search every Naruto character…"
              className="w-full bg-[#0d0f16]/90 border border-gold-dim/40 rounded-lg px-5 py-3.5 text-sm text-foreground placeholder-foreground/35 focus:border-vermillion-bright focus:outline-none transition-colors shadow-inner font-kanji"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/45 hover:text-vermillion-bright text-xs cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <section className="mt-16">
          <div className="mb-6 flex items-center gap-4">
            <span className="hanko h-10 w-10 text-[9px] font-semibold flex items-center justify-center">
              {searchQuery.trim() ? "SRC" : "LIB"}
            </span>
            <h2 className="font-display text-2xl font-semibold tracking-wide text-foreground">
              {searchQuery.trim() ? "Search Results" : "Grand Library"}
            </h2>
            {!loading && !error && (
              <span className="text-[11px] uppercase tracking-[0.2em] text-foreground/35">
                {filtered.length.toLocaleString()} shinobi
              </span>
            )}
            <span className="rule-gold flex-1" />
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
              <div className="h-7 w-7 animate-spin rounded-full border-2 border-vermillion border-t-transparent" />
              <p className="text-xs uppercase tracking-widest text-foreground/45 font-kanji animate-pulse">
                Unrolling the archive…
              </p>
            </div>
          ) : error ? (
            <p className="text-center text-sm text-vermillion-bright/60 py-12 font-kanji">{error}</p>
          ) : shown.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-sm text-foreground/40 font-kanji">
                This name is not written in any ninja scrolls.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {shown.map((apiChar) => (
                  <CharacterCard key={apiChar.id} c={apiCharToMeta(apiChar)} />
                ))}
              </div>

              {hasMore && (
                <div className="mt-12 flex justify-center">
                  <button
                    onClick={() => setVisible((v) => v + PAGE)}
                    className="bg-ink hover:bg-ink-soft border border-gold-dim/40 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-foreground/80 transition-all hover:border-vermillion-bright hover:text-vermillion-bright cursor-pointer"
                  >
                    Load More Shinobi
                  </button>
                </div>
              )}
            </>
          )}
        </section>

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
