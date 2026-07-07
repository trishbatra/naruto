"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PixelNinja from "./PixelNinja";
import { CharMeta } from "./roster";
import { CHARACTER_DETAILS, type DetailedInfo } from "./characterDetails";
import { useRasengan } from "../rasengan/RasenganProvider";

type CharacterApiResponse = {
  characters?: DetailedInfo[];
};

export default function CharacterCard({ c }: { c: CharMeta & { _details?: DetailedInfo } }) {
  const [hover, setHover] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [incoming, setIncoming] = useState(false);
  const [fetchedDetails, setFetchedDetails] = useState<DetailedInfo | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const { launchAt } = useRasengan();

  const details = CHARACTER_DETAILS[c.id] || c._details || fetchedDetails || null;
  const clanVal = details?.personal?.clan
    ? Array.isArray(details.personal.clan)
      ? details.personal.clan.join(", ")
      : String(details.personal.clan)
    : "";

  const showModal = () => {
    if (!details) setLoadingDetails(true);
    setOpenModal(true);
  };

  const openWithRasengan = () => {
    if (incoming || openModal) return;
    const el = cardRef.current;
    if (!el) {
      showModal();
      return;
    }
    setIncoming(true);
    launchAt(el, () => {
      el.classList.remove("hit-shake");
      void el.offsetWidth;
      el.classList.add("hit-shake");
      showModal();
      window.setTimeout(() => {
        el.classList.remove("hit-shake");
        setIncoming(false);
      }, 450);
    });
  };

  useEffect(() => {
    if (openModal && !details && loadingDetails) {
      let alive = true;
      fetch(`https://dattebayo-api.onrender.com/characters?name=${encodeURIComponent(c.name)}`)
        .then((res) => {
          if (!res.ok) throw new Error();
          return res.json() as Promise<CharacterApiResponse>;
        })
        .then((data) => {
          if (alive && data.characters && data.characters.length > 0) {
            setFetchedDetails(data.characters[0]);
          }
        })
        .catch(() => {})
        .finally(() => {
          if (alive) setLoadingDetails(false);
        });
      return () => {
        alive = false;
      };
    }
  }, [openModal, details, loadingDetails, c.name]);

  return (
    <>
      <div
        ref={cardRef}
        data-rasengan-target
        role="button"
        aria-label={`Open ${c.name} shinobi file`}
        aria-busy={incoming}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        onClick={openWithRasengan}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openWithRasengan();
          }
        }}
        tabIndex={0}
        className="group relative flex h-full flex-col items-center overflow-hidden border bg-ink px-4 pb-5 pt-8 text-center outline-none cursor-pointer transition-all duration-300"
        style={{
          borderColor: hover ? c.accent : "rgba(122,106,72,0.22)",
          boxShadow: hover ? `0 0 30px ${c.accent}33` : "none",
        }}
      >
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(ellipse at 50% 100%, ${c.accent}33, transparent 70%)`,
          }}
        />

        <div className="relative grid h-[150px] place-items-end">
          <PixelNinja id={c.id} scale={11} active={hover} anim={c.anim} name={c.name} team={c.team} village={c.village} clan={clanVal} />
        </div>

        <h3 className="font-display mt-4 text-base font-semibold tracking-wide text-foreground">
          {c.name}
        </h3>
        <p className="font-kanji text-[10px] tracking-[0.1em] text-foreground/35 uppercase">
          {c.team}
        </p>

        <motion.div
          initial={false}
          animate={{ height: hover ? "auto" : 0, opacity: hover ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="w-full overflow-hidden"
        >
          <div className="rule-gold my-3" />
          <p className="text-[10px] uppercase tracking-[0.2em] text-foreground/45">
            {c.village}
          </p>
          <p
            className="mt-1 text-xs font-semibold uppercase tracking-[0.15em]"
            style={{ color: c.accent }}
          >
            {c.jutsu}
          </p>
        </motion.div>
      </div>

      <AnimatePresence>
        {openModal && (
          <div 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-3 py-4 text-left cursor-default backdrop-blur-md sm:px-6"
            onClick={() => setOpenModal(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={`shinobi-modal-${c.id}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative flex max-h-[92dvh] min-h-0 w-full max-w-5xl flex-col overflow-hidden rounded-lg border text-foreground shadow-2xl"
              style={{
                background:
                  "linear-gradient(135deg, color-mix(in srgb, var(--ink) 96%, black 4%) 0%, color-mix(in srgb, var(--background) 78%, var(--navy) 22%) 100%)",
                borderColor:
                  "color-mix(in srgb, var(--vermillion) 58%, var(--gold-dim) 42%)",
                boxShadow:
                  "0 24px 80px rgba(0,0,0,0.68), 0 0 70px color-mix(in srgb, var(--aura) 28%, transparent), inset 0 0 0 1px rgba(255,255,255,0.06)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                aria-label="Close shinobi file"
                onClick={() => setOpenModal(false)}
                className="absolute right-4 top-4 z-[110] grid h-9 w-9 place-items-center rounded-full border border-gold-dim/25 bg-black/35 text-lg leading-none text-foreground/75 transition-all hover:border-vermillion-bright hover:text-vermillion-bright"
              >
                ✕
              </button>

              <div className="border-b border-gold-dim/20 px-5 py-4 pr-16 sm:px-7">
                <p className="font-kanji text-[10px] uppercase tracking-[0.28em] text-vermillion-bright/75">
                  Shinobi File
                </p>
                <h2
                  id={`shinobi-modal-${c.id}`}
                  className="font-display mt-1 text-2xl font-semibold leading-tight text-foreground sm:text-3xl"
                >
                  {c.name}
                </h2>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/50">
                  {c.village} · {c.team}
                </p>
              </div>

              <div
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 sm:p-7"
                style={{
                  scrollbarColor:
                    "var(--vermillion) color-mix(in srgb, var(--background) 74%, black 26%)",
                }}
              >
                <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
                  <div className="flex flex-col items-center border-b border-gold-dim/20 pb-6 text-center lg:sticky lg:top-0 lg:self-start lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
                    <div className="relative flex h-48 w-48 items-center justify-center rounded-lg border border-vermillion/30 bg-background/50 p-6 shadow-[inset_0_0_40px_rgba(0,0,0,0.28)]">
                      <div
                        className="pointer-events-none absolute inset-0 rounded-lg opacity-60"
                        style={{
                          background: `radial-gradient(circle at 50% 10%, ${c.accent}35, transparent 64%)`,
                        }}
                      />
                      <PixelNinja id={c.id} scale={12} active={true} anim={c.anim} name={c.name} team={c.team} village={c.village} clan={clanVal} />
                    </div>
                    
                    <h3 className="font-display mt-4 text-xl font-bold text-foreground">
                      {c.name}
                    </h3>
                    <p className="font-kanji mt-1 text-xs text-foreground/45 uppercase tracking-wider">
                      {c.short ?? c.name.split(" ")[0]}
                    </p>

                    <div className="rule-gold my-4 w-full" />

                    <div className="w-full text-left space-y-3 text-[11px]">
                      <div>
                        <span className="text-foreground/40 block uppercase tracking-wider text-[9px]">Village</span>
                        <span className="text-foreground font-semibold">{c.village}</span>
                      </div>
                      <div>
                        <span className="text-foreground/40 block uppercase tracking-wider text-[9px]">Team</span>
                        <span className="text-foreground font-semibold">{c.team}</span>
                      </div>
                      <div>
                        <span className="text-foreground/40 block uppercase tracking-wider text-[9px]">Signature Jutsu</span>
                        <span className="font-semibold text-vermillion-bright">{c.jutsu}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {loadingDetails ? (
                      <div className="h-full flex flex-col items-center justify-center py-20 gap-3">
                        <div className="h-7 w-7 animate-spin rounded-full border-2 border-vermillion border-t-transparent" />
                        <p className="text-xs uppercase tracking-widest text-foreground/45 font-kanji animate-pulse">
                          Unrolling scrolls...
                        </p>
                      </div>
                    ) : details ? (
                      <>
                        {/* Personal Info Grid */}
                        <div>
                          <h3 className="font-display text-xs uppercase tracking-[0.2em] text-gold border-b border-gold-dim/25 pb-1.5 mb-3 font-bold">
                            Personal Details
                          </h3>
                          <div className="grid grid-cols-1 gap-4 text-[11px] sm:grid-cols-2">
                            {details.personal?.birthdate && (
                              <div>
                                <span className="text-foreground/40 block uppercase tracking-wider text-[9px]">Birthdate</span>
                                <span className="text-foreground font-medium">{details.personal.birthdate}</span>
                              </div>
                            )}
                            {details.personal?.sex && (
                              <div>
                                <span className="text-foreground/40 block uppercase tracking-wider text-[9px]">Gender</span>
                                <span className="text-foreground font-medium">{details.personal.sex}</span>
                              </div>
                            )}
                            {details.personal?.bloodType && (
                              <div>
                                <span className="text-foreground/40 block uppercase tracking-wider text-[9px]">Blood Type</span>
                                <span className="text-foreground font-medium">{details.personal.bloodType}</span>
                              </div>
                            )}
                            {details.personal?.species && (
                              <div>
                                <span className="text-foreground/40 block uppercase tracking-wider text-[9px]">Species</span>
                                <span className="text-foreground font-medium">{details.personal.species}</span>
                              </div>
                            )}
                            {details.personal?.classification && (
                              <div className="col-span-2">
                                <span className="text-foreground/40 block uppercase tracking-wider text-[9px]">Classification</span>
                                <span className="text-foreground font-medium">
                                  {Array.isArray(details.personal.classification)
                                    ? details.personal.classification.join(", ")
                                    : details.personal.classification}
                                </span>
                              </div>
                            )}
                            {details.personal?.clan && (
                              <div>
                                <span className="text-foreground/40 block uppercase tracking-wider text-[9px]">Clan</span>
                                <span className="text-foreground font-medium">
                                  {Array.isArray(details.personal.clan)
                                    ? details.personal.clan.join(", ")
                                    : details.personal.clan}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Nature Types & Jutsu */}
                        <div className="grid gap-6 sm:grid-cols-2">
                          {details.natureType && details.natureType.length > 0 && (
                            <div>
                              <h3 className="font-display text-xs uppercase tracking-[0.2em] text-gold border-b border-gold-dim/25 pb-1.5 mb-2.5 font-bold">
                                Chakra Nature
                              </h3>
                              <div className="flex flex-wrap gap-1.5 mt-2">
                                {details.natureType.map((nature: string) => (
                                  <span
                                    key={nature}
                                    className="px-2 py-0.5 rounded text-[9px] bg-gold/10 border border-gold-dim/20 text-gold font-semibold tracking-wide uppercase"
                                  >
                                    {nature.replace(" (Affinity)", "")}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {details.jutsu && details.jutsu.length > 0 && (
                            <div>
                              <h3 className="font-display text-xs uppercase tracking-[0.2em] text-gold border-b border-gold-dim/25 pb-1.5 mb-2.5 font-bold">
                                Notable Jutsu
                              </h3>
                              <ul className="list-disc pl-4 space-y-1 text-[11px] text-foreground/80 mt-2">
                                {details.jutsu.slice(0, 15).map((j: string) => (
                                  <li key={j}>{j}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>

                        {/* Family */}
                        {details.family && Object.keys(details.family).length > 0 && (
                          <div>
                            <h3 className="font-display text-xs uppercase tracking-[0.2em] text-gold border-b border-gold-dim/25 pb-1.5 mb-3 font-bold">
                              Family & Relations
                            </h3>
                            <div className="grid grid-cols-1 gap-x-6 gap-y-2 text-[11px] sm:grid-cols-2">
                              {Object.entries(details.family).map(([rel, name]) => (
                                <div key={rel} className="flex min-w-0 justify-between gap-3 border-b border-gold-dim/10 py-1">
                                  <span className="shrink-0 text-foreground/40 capitalize">{rel}</span>
                                  <span className="min-w-0 text-right font-semibold text-foreground">{String(name)}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Debut */}
                        {details.debut && (
                          <div>
                            <h3 className="font-display text-xs uppercase tracking-[0.2em] text-gold border-b border-gold-dim/25 pb-1.5 mb-3 font-bold">
                              Debut Appearances
                            </h3>
                            <div className="grid grid-cols-1 gap-4 text-[11px] sm:grid-cols-2">
                              {details.debut.manga && (
                                <div>
                                  <span className="text-foreground/40 block uppercase tracking-wider text-[9px]">Manga Debut</span>
                                  <span className="text-foreground font-medium">{details.debut.manga}</span>
                                </div>
                              )}
                              {details.debut.anime && (
                                <div>
                                  <span className="text-foreground/40 block uppercase tracking-wider text-[9px]">Anime Debut</span>
                                  <span className="text-foreground font-medium">{details.debut.anime}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Voice Actors */}
                        {details.voiceActors && (
                          <div>
                            <h3 className="font-display text-xs uppercase tracking-[0.2em] text-gold border-b border-gold-dim/25 pb-1.5 mb-3 font-bold">
                              Voice Cast
                            </h3>
                            <div className="grid grid-cols-1 gap-4 text-[11px] sm:grid-cols-2">
                              {details.voiceActors.japanese && (
                                <div>
                                  <span className="text-foreground/40 block uppercase tracking-wider text-[9px]">Japanese VA</span>
                                  <span className="text-foreground font-medium">
                                    {Array.isArray(details.voiceActors.japanese)
                                      ? details.voiceActors.japanese[0]
                                      : details.voiceActors.japanese}
                                  </span>
                                </div>
                              )}
                              {details.voiceActors.english && (
                                <div>
                                  <span className="text-foreground/40 block uppercase tracking-wider text-[9px]">English VA</span>
                                  <span className="text-foreground font-medium">
                                    {Array.isArray(details.voiceActors.english)
                                      ? details.voiceActors.english[0]
                                      : details.voiceActors.english}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="h-full flex items-center justify-center text-xs text-foreground/40 py-12">
                        Detailed archive scrolls for this shinobi are sealed in the Hokage&apos;s tower.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
