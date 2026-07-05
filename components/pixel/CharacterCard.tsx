"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PixelNinja from "./PixelNinja";
import { CharMeta } from "./roster";
import { CHARACTER_DETAILS } from "./characterDetails";

export default function CharacterCard({ c }: { c: CharMeta & { _details?: any } }) {
  const [hover, setHover] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [fetchedDetails, setFetchedDetails] = useState<any>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  const details = CHARACTER_DETAILS[c.id] || c._details || fetchedDetails || null;
  const clanVal = details?.personal?.clan
    ? Array.isArray(details.personal.clan)
      ? details.personal.clan.join(", ")
      : String(details.personal.clan)
    : "";

  useEffect(() => {
    if (openModal && !details && !loadingDetails) {
      setLoadingDetails(true);
      fetch(`https://dattebayo-api.onrender.com/characters?name=${encodeURIComponent(c.name)}`)
        .then((res) => {
          if (!res.ok) throw new Error();
          return res.json();
        })
        .then((data) => {
          if (data.characters && data.characters.length > 0) {
            setFetchedDetails(data.characters[0]);
          }
        })
        .catch(() => {})
        .finally(() => {
          setLoadingDetails(false);
        });
    }
  }, [openModal, details, loadingDetails, c.name]);

  return (
    <>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        onClick={() => setOpenModal(true)}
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
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md text-left cursor-default"
            onClick={() => setOpenModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative w-full max-w-3xl bg-[#0d0f16] border-2 border-gold-dim/40 rounded-xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setOpenModal(false)}
                className="absolute top-4 right-4 z-[110] w-8 h-8 rounded-full border border-gold-dim/20 flex items-center justify-center text-foreground/75 hover:text-vermillion-bright hover:border-vermillion-bright transition-all cursor-pointer bg-black/40"
              >
                ✕
              </button>

              <div className="flex-1 overflow-y-auto p-6 sm:p-8">
                <div className="grid gap-6 md:grid-cols-[220px_1fr]">
                  {/* Left Column: Pixel Ninja + Basic Meta */}
                  <div className="flex flex-col items-center text-center border-b border-gold-dim/10 pb-6 md:border-b-0 md:pb-0 md:border-r md:border-gold-dim/10 md:pr-6">
                    <div className="relative p-6 bg-black/45 border border-gold-dim/25 rounded-lg flex items-center justify-center h-44 w-44">
                      <PixelNinja id={c.id} scale={12} active={true} anim={c.anim} name={c.name} team={c.team} village={c.village} clan={clanVal} />
                    </div>
                    
                    <h2 className="font-display mt-4 text-xl font-bold text-foreground">
                      {c.name}
                    </h2>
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
                        <span className="text-vermillion-bright font-semibold">{c.jutsu}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Detailed Info */}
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
                          <div className="grid grid-cols-2 gap-4 text-[11px]">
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
                        <div className="grid sm:grid-cols-2 gap-6">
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
                            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[11px]">
                              {Object.entries(details.family).map(([rel, name]) => (
                                <div key={rel} className="flex justify-between border-b border-gold-dim/5 py-1">
                                  <span className="text-foreground/40 capitalize">{rel}</span>
                                  <span className="text-foreground font-semibold">{String(name)}</span>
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
                            <div className="grid grid-cols-2 gap-4 text-[11px]">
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
                            <div className="grid grid-cols-2 gap-4 text-[11px]">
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
                        Detailed archive scrolls for this shinobi are sealed in the Hokage's tower.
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
