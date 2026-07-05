"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PixelNinja from "./PixelNinja";
import PixelStyles from "./PixelStyles";
import { Fighter, ROSTER_FIGHTERS, fighterFromApi } from "./fighters";

function FighterButton({
  f,
  selected,
  onPick,
}: {
  f: Fighter;
  selected: boolean;
  onPick: () => void;
}) {
  return (
    <button
      onClick={onPick}
      className="group flex flex-col items-center gap-1 rounded-lg border p-2 outline-none transition-all hover:-translate-y-0.5"
      style={{
        borderColor: selected ? f.accent : "rgba(122,106,72,0.22)",
        boxShadow: selected ? `0 0 18px ${f.accent}44` : "none",
        background: selected ? `${f.accent}14` : "rgba(0,0,0,0.25)",
      }}
      title={f.name}
    >
      <span className="grid h-16 w-full place-items-end overflow-hidden">
        <PixelNinja
          id={f.id}
          scale={5}
          anim={f.anim}
          name={f.name}
          team={f.team}
          village={f.village}
          clan={f.clan}
        />
      </span>
      <span className="line-clamp-1 w-full text-center text-[10px] font-semibold leading-tight text-foreground/75 group-hover:text-foreground">
        {f.name}
      </span>
    </button>
  );
}

/**
 * Modal picker for one side of the duel. Shows the curated roster instantly and
 * searches the full 1,400+ character API on demand — any hit becomes a fighter
 * with live pixel art (hand-drawn if we have it, procedural otherwise).
 */
export default function DuelPicker({
  side,
  currentId,
  onSelect,
  onClose,
}: {
  side: "left" | "right";
  currentId: string;
  onSelect: (f: Fighter) => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [apiFighters, setApiFighters] = useState<Fighter[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const q = query.trim().toLowerCase();

  // instant local filter over the curated roster
  const rosterMatches = useMemo(
    () => (q ? ROSTER_FIGHTERS.filter((f) => f.name.toLowerCase().includes(q)) : ROSTER_FIGHTERS),
    [q]
  );

  // debounced deep search against the API
  useEffect(() => {
    if (!q) {
      setApiFighters([]);
      setError(null);
      return;
    }
    const controller = new AbortController();
    const t = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://dattebayo-api.onrender.com/characters?name=${encodeURIComponent(query.trim())}`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error();
        const data = await res.json();
        const known = new Set(ROSTER_FIGHTERS.map((f) => f.name.toLowerCase()));
        const mapped: Fighter[] = (data.characters || [])
          .map(fighterFromApi)
          .filter((f: Fighter) => !known.has(f.name.toLowerCase()));
        setApiFighters(mapped);
      } catch (err: any) {
        if (err?.name !== "AbortError") setError("Archive search failed. Try again.");
      } finally {
        setLoading(false);
      }
    }, 400);
    return () => {
      clearTimeout(t);
      controller.abort();
    };
  }, [q, query]);

  // roster hits first, then any extra characters the API turned up
  const results = useMemo(() => {
    const rosterIds = new Set(rosterMatches.map((f) => f.id));
    return [...rosterMatches, ...apiFighters.filter((f) => !rosterIds.has(f.id))];
  }, [rosterMatches, apiFighters]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
        onClick={onClose}
      >
        <PixelStyles />
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 8 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border-2 border-gold-dim/40 bg-[#0d0f16] shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* header */}
          <div className="flex items-center gap-4 border-b border-gold-dim/15 p-5">
            <span className="hanko flex h-9 w-9 items-center justify-center text-[9px] font-semibold">
              {side === "left" ? "L" : "R"}
            </span>
            <div className="flex-1">
              <h2 className="font-display text-lg font-semibold tracking-wide text-foreground">
                Choose {side === "left" ? "left" : "right"} fighter
              </h2>
              <p className="text-[10px] uppercase tracking-[0.2em] text-foreground/40">
                Curated roster · search all 1,400+ shinobi
              </p>
            </div>
            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-dim/20 bg-black/40 text-foreground/75 transition-all hover:border-vermillion-bright hover:text-vermillion-bright"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          {/* search */}
          <div className="relative border-b border-gold-dim/10 p-4">
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search any Naruto character…"
              className="font-kanji w-full rounded-lg border border-gold-dim/40 bg-[#0d0f16]/90 px-4 py-2.5 text-sm text-foreground placeholder-foreground/35 shadow-inner transition-colors focus:border-vermillion-bright focus:outline-none"
            />
            {loading && (
              <span className="absolute right-7 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin rounded-full border-2 border-vermillion border-t-transparent" />
            )}
          </div>

          {/* grid */}
          <div className="flex-1 overflow-y-auto p-4">
            {error && (
              <p className="font-kanji py-6 text-center text-xs text-vermillion-bright/70">{error}</p>
            )}
            {results.length === 0 && !loading ? (
              <p className="font-kanji py-10 text-center text-xs text-foreground/40">
                This name is not written in any ninja scrolls.
              </p>
            ) : (
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5">
                {results.map((f) => (
                  <FighterButton
                    key={f.id}
                    f={f}
                    selected={f.id === currentId}
                    onPick={() => {
                      onSelect(f);
                      onClose();
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
