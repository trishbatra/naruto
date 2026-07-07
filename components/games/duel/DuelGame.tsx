"use client";

import { useEffect, useRef, useState } from "react";
import PixelNinja from "@/components/pixel/PixelNinja";
import JutsuVfx, { JutsuVfxStyles } from "@/components/jutsu/fx/JutsuVfx";
import { classifyJutsu, type JutsuFxSpec } from "@/components/jutsu/fx/classify";
import { playImpact, playJutsu, playSealTick, playWhoosh } from "@/components/rasengan/sound";
import { type Combatant, type DuelEvent, type DuelState } from "@/games/duel/types";
import { ARENAS, randomArena, type Arena } from "./arenas";

/** How long the projectile flies before it lands, in ms (impact FX + sound sync to this). */
const FLY_MS = 380;
/** Total lifetime of one action's FX layers. */
const FX_MS = 1150;

type ActiveFx = DuelEvent & { spec: JutsuFxSpec | null };

/** Pokémon-style HP colour: green when healthy, amber when hurt, red when critical. */
function hpColor(pct: number) {
  if (pct > 50) return "#5fd08a";
  if (pct > 25) return "#f0c84a";
  return "#e8564a";
}

/** Name + HP + charge, boxed like a Pokémon battle panel. */
function InfoPanel({
  c,
  align,
  hurt,
  intent,
}: {
  c: Combatant;
  align: "left" | "right";
  hurt: boolean;
  /** what this combatant just did — shown as a status chip so nothing hides in a log */
  intent: string | null;
}) {
  const pct = Math.max(0, Math.round((c.hp / c.maxHp) * 100));
  return (
    <div
      className={`pointer-events-none absolute top-3 w-[46%] max-w-[15rem] sm:top-4 ${align === "left" ? "left-3 sm:left-4" : "right-3 sm:right-4"}`}
    >
      <div className="rounded-lg border-2 border-[#2c3654] bg-[#101728]/90 px-3 py-2 shadow-[0_3px_0_rgba(0,0,0,0.35)]">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-display truncate text-sm font-semibold tracking-wide" style={{ color: c.fighter.accent }}>
            {c.fighter.short}
          </span>
          <span className={`font-mono text-[11px] tabular-nums ${hurt ? "dg-hp-hurt" : "text-foreground/70"}`}>
            {c.hp}/{c.maxHp}
          </span>
        </div>
        <div className="mt-1.5 flex items-center gap-1.5">
          <span className="font-mono text-[8px] tracking-widest text-foreground/40">HP</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full border border-black/50 bg-black/50">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${pct}%`,
                background: hurt ? "#fff" : hpColor(pct),
                boxShadow: hurt ? "0 0 10px #fff" : "none",
              }}
            />
          </div>
        </div>
        <div className="mt-1 flex items-center justify-between">
          <span className="text-[10px] tracking-wide text-gold">
            {"◆".repeat(c.charge)}
            <span className="text-gold/30">{"◇".repeat(Math.max(0, 3 - c.charge))}</span>
          </span>
          {(c.guarding || intent) && (
            <span
              className="rounded-sm border px-1 py-px text-[8px] font-semibold uppercase tracking-widest"
              style={{
                borderColor: c.guarding ? "#7fd0ff88" : "#f0c84a88",
                color: c.guarding ? "#9fdcff" : "#f0c84a",
              }}
            >
              {c.guarding ? "GUARDING" : intent}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/** Kind-tinted burst that blooms where a strike lands. */
function ImpactBurst({ spec, crit }: { spec: JutsuFxSpec; crit: boolean }) {
  const c = spec.kind === "amaterasu" ? spec.core : spec.color;
  return (
    <div className="dg-impact pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2">
      <svg viewBox="0 0 100 100" className={crit ? "h-36 w-36" : "h-28 w-28"}>
        {[...Array(9)].map((_, i) => (
          <polygon
            key={i}
            points="50,50 46,34 50,8 54,34"
            fill={i % 2 ? c : spec.core}
            transform={`rotate(${i * 40} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="11" fill={spec.core} />
        <circle cx="50" cy="50" r="18" fill="none" stroke={c} strokeWidth="3" />
      </svg>
    </div>
  );
}

/** Build the Pokémon-style message lines for the latest event. */
function messageFor(e: DuelEvent | null, status: string, playerName: string, enemyName: string, busy: boolean): string[] {
  if (status === "won") return [`${enemyName} is down!`, "You win the duel!"];
  if (status === "lost") return [`${playerName} is down…`, "The enemy takes the round."];
  if (!e) return [`A wild ${enemyName} wants to fight!`, `What will ${playerName} do?`];

  const who = e.side === "player" ? playerName : enemyName;
  const lines: string[] = [];
  if (e.action === "focus") lines.push(`${who} is gathering chakra…`);
  else if (e.action === "guard") lines.push(`${who} braces to guard!`);
  else if (e.jutsu) {
    lines.push(`${who} used ${e.jutsu.toUpperCase()}!`);
    if (e.kind === "miss") lines.push("…but it missed!");
    else if (e.kind === "crit") lines.push(`A critical hit! ${e.damage} damage!`);
    else lines.push(`It lands for ${e.damage} damage!`);
  }
  if (!busy && status === "fighting") lines.push(`What will ${playerName} do?`);
  return lines;
}

export default function DuelGame({ duel }: { duel: DuelState }) {
  const { status, roster, player, enemy, turn, busy, lastEvent } = duel;

  const [fx, setFx] = useState<ActiveFx | null>(null);
  const [arena, setArena] = useState<Arena>(ARENAS[0]);
  const seenRef = useRef<number>(-1);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const soundRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // a fresh random battlefield every time a fight begins
  useEffect(() => {
    if (status === "fighting") setArena(randomArena());
  }, [status === "fighting"]); // eslint-disable-line react-hooks/exhaustive-deps

  // choreograph each new duel event: cast sound now, impact sound on landing,
  // FX layers live for FX_MS then clear
  useEffect(() => {
    if (!lastEvent || lastEvent.id === seenRef.current) return;
    seenRef.current = lastEvent.id;

    const attacker = lastEvent.side === "player" ? player : enemy;
    const spec =
      lastEvent.action === "strike" && lastEvent.jutsu
        ? classifyJutsu(lastEvent.jutsu, attacker?.fighter.accent)
        : null;

    if (lastEvent.action === "strike" && spec) {
      playJutsu(spec.kind);
      if (lastEvent.kind !== "miss") {
        soundRef.current = setTimeout(() => playImpact(), FLY_MS);
      }
    } else if (lastEvent.action === "guard") {
      playSealTick(3);
    } else if (lastEvent.action === "focus") {
      playWhoosh();
    }

    setFx({ ...lastEvent, spec });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setFx(null), FX_MS);
  }, [lastEvent, player, enemy]);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (soundRef.current) clearTimeout(soundRef.current);
    },
    []
  );

  if (status === "select") {
    return (
      <div className="mx-auto max-w-4xl">
        <p className="mb-5 text-center text-sm uppercase tracking-[0.3em] text-foreground/60">
          Choose your fighter
        </p>
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 md:grid-cols-7">
          {roster.map((f) => (
            <button
              key={f.id}
              onClick={() => duel.choose(f.id)}
              className="flex flex-col items-center gap-1.5 rounded-lg border border-gold-dim/25 bg-black/25 p-2.5 transition-all hover:-translate-y-1 hover:border-vermillion-bright hover:bg-vermillion/10"
              title={f.name}
            >
              <span className="grid h-14 w-full place-items-end overflow-hidden">
                <PixelNinja id={f.id} scale={3.6} anim={f.anim} name={f.name} team={f.team} village={f.village} />
              </span>
              <span className="text-[10px] text-foreground/75">{f.short}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (!player || !enemy) return null;

  const strike = fx?.action === "strike" ? fx : null;
  const fromPlayer = fx?.side === "player";
  const crit = fx?.kind === "crit";
  const miss = fx?.kind === "miss";
  const loser = status === "won" ? "enemy" : status === "lost" ? "player" : null;
  const moves = player.fighter.jutsuList.slice(0, 4);
  const msg = messageFor(lastEvent, status, player.fighter.short, enemy.fighter.short, busy);

  // pose classes per side
  const sideClass = (side: "player" | "enemy") => {
    const cls: string[] = [];
    if (loser === side) cls.push("dg-ko");
    if (fx) {
      const isActor = fx.side === side;
      if (isActor && fx.action === "strike") cls.push(side === "player" ? "dg-lunge-r" : "dg-lunge-l");
      if (!isActor && strike && !miss) cls.push("dg-hurt");
      if (!isActor && strike && miss) cls.push("dg-dodge");
    }
    return cls.join(" ");
  };

  // status chips: surface the LAST thing each side did so nothing hides in a log
  const intentOf = (side: "player" | "enemy"): string | null => {
    if (!lastEvent || lastEvent.side !== side || status !== "fighting") return null;
    if (lastEvent.action === "focus") return "FOCUSING";
    return null; // guarding is shown via the persistent `guarding` flag
  };

  return (
    <div className="mx-auto w-full max-w-4xl">
      <JutsuVfxStyles />
      <style>{`
        .dg-lunge-r { animation: dg-lunge-r 0.55s cubic-bezier(.6,0,.4,1); }
        .dg-lunge-l { animation: dg-lunge-l 0.55s cubic-bezier(.6,0,.4,1); }
        @keyframes dg-lunge-r { 0% { transform: translateX(0) } 28% { transform: translateX(-16px) } 55% { transform: translateX(42px) } 100% { transform: translateX(0) } }
        @keyframes dg-lunge-l { 0% { transform: translateX(0) } 28% { transform: translateX(16px) } 55% { transform: translateX(-42px) } 100% { transform: translateX(0) } }

        .dg-hurt { animation: dg-hurt 0.5s steps(3, end) ${FLY_MS}ms; }
        @keyframes dg-hurt {
          0% { transform: translateX(0); filter: none; }
          20% { transform: translateX(16px) rotate(4deg); filter: brightness(2.4) saturate(0.4); }
          45% { transform: translateX(-9px) rotate(-3deg); filter: brightness(1.6); }
          70% { transform: translateX(7px); filter: brightness(1.9); }
          100% { transform: translateX(0); filter: none; }
        }
        .dg-dodge { animation: dg-dodge 0.55s ease-out ${FLY_MS - 120}ms; }
        @keyframes dg-dodge {
          0% { transform: translate(0,0); opacity: 1; }
          35% { transform: translate(30px,-40px); opacity: 0.45; }
          70% { transform: translate(22px,0); opacity: 0.8; }
          100% { transform: translate(0,0); opacity: 1; }
        }
        .dg-ko { animation: dg-ko 0.9s ease-in forwards; }
        @keyframes dg-ko {
          0% { transform: rotate(0) translateY(0); filter: none; }
          40% { transform: rotate(-12deg) translateY(2px); filter: grayscale(0.5); }
          100% { transform: rotate(-84deg) translateY(30px); filter: grayscale(1) brightness(0.6); opacity: 0.75; }
        }

        .dg-fly-r { animation: dg-fly-r ${FLY_MS}ms cubic-bezier(.5,0,.9,.6) forwards; }
        .dg-fly-l { animation: dg-fly-l ${FLY_MS}ms cubic-bezier(.5,0,.9,.6) forwards; }
        @keyframes dg-fly-r { 0% { left: 15%; opacity: 0; transform: translateY(0) scale(.6) } 15% { opacity: 1 } 100% { left: 78%; transform: translateY(-10px) scale(1.15); opacity: 1 } }
        @keyframes dg-fly-l { 0% { left: 78%; opacity: 0; transform: translateY(0) scale(.6) } 15% { opacity: 1 } 100% { left: 15%; transform: translateY(-10px) scale(1.15); opacity: 1 } }

        .dg-impact { opacity: 0; animation: dg-impact 0.5s ease-out ${FLY_MS}ms; }
        @keyframes dg-impact {
          0% { opacity: 0; transform: translate(-50%,-50%) scale(0.2) rotate(0deg); }
          25% { opacity: 1; transform: translate(-50%,-50%) scale(1.05) rotate(10deg); }
          70% { opacity: 0.9; transform: translate(-50%,-50%) scale(1.35) rotate(-6deg); }
          100% { opacity: 0; transform: translate(-50%,-50%) scale(1.7) rotate(4deg); }
        }
        .dg-shake { animation: dg-shake 0.45s linear ${FLY_MS}ms; }
        @keyframes dg-shake {
          0%,100% { transform: translate(0,0) }
          15% { transform: translate(-7px,4px) } 30% { transform: translate(8px,-4px) }
          45% { transform: translate(-6px,-3px) } 60% { transform: translate(6px,3px) }
          75% { transform: translate(-4px,2px) } 90% { transform: translate(3px,-2px) }
        }
        .dg-flash { opacity: 0; animation: dg-flash 0.4s ease-out ${FLY_MS}ms; }
        @keyframes dg-flash { 0% { opacity: 0 } 20% { opacity: .55 } 100% { opacity: 0 } }

        .dg-dmg { opacity: 0; animation: dg-dmg 0.9s ease-out ${FLY_MS}ms forwards; }
        @keyframes dg-dmg {
          0% { opacity: 0; transform: translate(-50%, 0) scale(.6); }
          20% { opacity: 1; transform: translate(-50%, -16px) scale(1.2); }
          100% { opacity: 0; transform: translate(-50%, -58px) scale(1); }
        }
        .dg-callout { animation: dg-callout 1.05s ease-out forwards; }
        @keyframes dg-callout {
          0% { opacity: 0; transform: translateY(10px) scale(.92); }
          18% { opacity: 1; transform: translateY(0) scale(1.04); }
          75% { opacity: 1; transform: translateY(0) scale(1); }
          100% { opacity: 0; transform: translateY(-6px) scale(1.02); }
        }
        .dg-guard { animation: dg-guard 0.9s ease-out forwards; }
        @keyframes dg-guard {
          0% { opacity: 0; transform: scale(.5); }
          30% { opacity: 1; transform: scale(1.06); }
          80% { opacity: .8; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.1); }
        }
        .dg-focus-p { animation: dg-focus-p 0.9s ease-out forwards; }
        @keyframes dg-focus-p {
          0% { opacity: 0; transform: translateY(12px) scale(.6); }
          30% { opacity: 1; }
          100% { opacity: 0; transform: translateY(-52px) scale(1.2); }
        }
        .dg-hp-hurt { animation: dg-hp-hurt 0.5s steps(2,end) ${FLY_MS}ms; color: #ff5a4a; }
        @keyframes dg-hp-hurt { 0%,100% { color: #ff5a4a } 50% { color: #fff } }
        .dg-msg-line { animation: dg-msg-line 0.25s ease-out both; }
        @keyframes dg-msg-line { from { opacity: 0; transform: translateY(4px) } to { opacity: 1; transform: translateY(0) } }
        @media (prefers-reduced-motion: reduce) {
          .dg-lunge-r, .dg-lunge-l, .dg-hurt, .dg-dodge, .dg-fly-r, .dg-fly-l,
          .dg-impact, .dg-shake, .dg-flash, .dg-guard, .dg-focus-p { animation: none !important; opacity: 0; }
          .dg-dmg, .dg-callout, .dg-msg-line { animation: none !important; opacity: 1; }
          .dg-ko { animation: none !important; opacity: .6; filter: grayscale(1); }
        }
      `}</style>

      {/* ================= battle frame ================= */}
      <div className="overflow-hidden rounded-2xl border-2 border-gold-dim/40 shadow-[0_10px_40px_rgba(0,0,0,0.45)]">
        {/* ---- the arena ---- */}
        <div
          className={`relative h-[21rem] sm:h-[26rem] ${strike && crit ? "dg-shake" : ""}`}
          style={{ background: arena.sky }}
        >
          <arena.Scene />

          {/* ground */}
          <div className="absolute inset-x-0 bottom-0 h-[18%]" style={{ background: arena.ground }} />
          <div className="absolute inset-x-6 bottom-[18%] h-px" style={{ background: arena.groundLine }} />

          {/* arena name + turn chip */}
          <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-black/30 bg-black/35 px-3 py-0.5 text-center backdrop-blur-[1px]">
            <span className="font-kanji mr-2 text-[9px] text-foreground/60">{arena.kanji}</span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-foreground/70">{arena.name}</span>
            <span className="ml-2 text-[9px] uppercase tracking-widest text-foreground/40">· turn {turn}</span>
          </div>

          {/* crit whiteout */}
          {strike && crit && (
            <div key={`fl${fx!.id}`} className="dg-flash pointer-events-none absolute inset-0 bg-white" />
          )}

          {/* jutsu name callout */}
          {strike && strike.jutsu && (
            <div key={`co${fx!.id}`} className="dg-callout pointer-events-none absolute inset-x-0 top-[26%] z-10 text-center">
              <span
                className="font-display text-2xl font-bold uppercase tracking-[0.2em] sm:text-3xl"
                style={{
                  color: strike.spec?.kind === "amaterasu" ? strike.spec.core : strike.spec?.color,
                  textShadow: `0 0 20px ${strike.spec?.color}aa, 0 2px 4px rgba(0,0,0,0.6)`,
                }}
              >
                {strike.jutsu}
              </span>
            </div>
          )}

          {/* info panels — everything readable at a glance, Pokémon-style */}
          <InfoPanel c={player} align="left" hurt={!!strike && !fromPlayer && !miss} intent={intentOf("player")} />
          <InfoPanel c={enemy} align="right" hurt={!!strike && fromPlayer && !miss} intent={intentOf("enemy")} />

          {/* ---- player ---- */}
          <div className={`absolute bottom-[12%] left-[9%] ${sideClass("player")}`}>
            <PixelNinja id={player.fighter.id} scale={7} anim={player.fighter.anim} active={status === "fighting"} name={player.fighter.name} team={player.fighter.team} village={player.fighter.village} />
            {fx && fx.side === "player" && fx.action !== "strike" && (
              <SelfFx key={fx.id} fx={fx} color={player.fighter.accent} />
            )}
          </div>

          {/* ---- enemy (mirrored) ---- */}
          <div className={`absolute bottom-[12%] right-[9%] ${sideClass("enemy")}`}>
            <div className="scale-x-[-1]">
              <PixelNinja id={enemy.fighter.id} scale={7} anim={enemy.fighter.anim} active={status === "fighting"} name={enemy.fighter.name} team={enemy.fighter.team} village={enemy.fighter.village} />
            </div>
            {fx && fx.side === "enemy" && fx.action !== "strike" && (
              <SelfFx key={fx.id} fx={fx} color={enemy.fighter.accent} />
            )}
          </div>

          {/* ---- projectile + impact + damage ---- */}
          {strike && strike.spec && (
            <div key={`pj${fx!.id}`} className="pointer-events-none absolute inset-0">
              <div className={`absolute top-[52%] -translate-y-1/2 ${fromPlayer ? "dg-fly-r" : "dg-fly-l"}`}>
                <JutsuVfx spec={strike.spec} size={crit ? 72 : 54} />
              </div>
              {!miss && (
                <div className={`absolute inset-y-0 ${fromPlayer ? "right-[4%]" : "left-[4%]"} w-1/4`}>
                  <ImpactBurst spec={strike.spec} crit={crit} />
                </div>
              )}
              <span
                className="dg-dmg font-display absolute top-[34%] text-3xl font-bold sm:text-4xl"
                style={{
                  left: fromPlayer ? "84%" : "16%",
                  color: miss ? "#c8d0dc" : crit ? "#ffd24a" : "#ff6a4a",
                  textShadow: miss ? "0 2px 4px rgba(0,0,0,0.6)" : "0 0 16px rgba(255,90,40,0.6), 0 2px 4px rgba(0,0,0,0.6)",
                }}
              >
                {miss ? "MISS" : `-${strike.damage}`}
              </span>
            </div>
          )}
        </div>

        {/* ================= message + command bar ================= */}
        <div className="grid border-t-2 border-gold-dim/40 bg-[#131a2e] sm:grid-cols-[1.35fr_1fr]">
          {/* message box */}
          <div className="min-h-[6.5rem] border-b-2 border-gold-dim/25 p-4 sm:border-b-0 sm:border-r-2">
            <div className="flex h-full flex-col justify-center gap-1.5">
              {msg.map((line, i) => (
                <p
                  key={`${lastEvent?.id ?? "s"}-${i}`}
                  className="dg-msg-line font-mono text-[13px] leading-snug text-foreground/90"
                  style={{ animationDelay: `${i * 0.12}s` }}
                >
                  {line}
                </p>
              ))}
            </div>
          </div>

          {/* command menu — the fighter's actual jutsu, plus guard & focus */}
          {status === "fighting" ? (
            <div className="grid grid-cols-2 gap-1.5 p-3">
              {moves.map((j) => {
                const spec = classifyJutsu(j, player.fighter.accent);
                const chipColor = spec.kind === "amaterasu" ? spec.core : spec.color;
                return (
                  <button
                    key={j}
                    disabled={busy}
                    onClick={() => duel.act("strike", j)}
                    title={`${j} — ${spec.label}`}
                    className="group flex items-center gap-2 rounded-md border border-gold-dim/30 bg-black/25 px-2.5 py-2 text-left transition-colors hover:border-vermillion-bright hover:bg-vermillion/10 disabled:opacity-40"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: chipColor, boxShadow: `0 0 6px ${chipColor}` }} />
                    <span className="truncate text-[11px] font-semibold text-foreground/90">{j}</span>
                  </button>
                );
              })}
              <button
                disabled={busy}
                onClick={() => duel.act("guard")}
                title="Halve the next hit you take"
                className="flex items-center gap-2 rounded-md border border-gold-dim/30 bg-black/25 px-2.5 py-2 text-left transition-colors hover:border-chakra hover:bg-chakra/10 disabled:opacity-40"
              >
                <span className="font-kanji text-xs text-chakra">守</span>
                <span className="text-[11px] font-semibold text-foreground/90">Guard</span>
              </button>
              <button
                disabled={busy}
                onClick={() => duel.act("focus")}
                title="Build chakra — each ◆ adds power to your next jutsu"
                className="flex items-center gap-2 rounded-md border border-gold-dim/30 bg-black/25 px-2.5 py-2 text-left transition-colors hover:border-gold hover:bg-gold/10 disabled:opacity-40"
              >
                <span className="font-kanji text-xs text-gold">集</span>
                <span className="text-[11px] font-semibold text-foreground/90">Focus</span>
              </button>
            </div>
          ) : (
            <div className="grid place-items-center p-4">
              <div className="text-center">
                <p className="font-display text-2xl" style={{ color: status === "won" ? "#5fd08a" : "#e2554a" }}>
                  {status === "won" ? "Victory!" : "Defeated…"}
                </p>
                <button
                  onClick={() => duel.restart()}
                  className="mt-3 rounded-full border-2 border-vermillion-bright/70 px-6 py-2 text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:bg-vermillion/20"
                >
                  New duel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Guard dome / focus chakra rising around the acting fighter. */
function SelfFx({ fx, color }: { fx: ActiveFx; color: string }) {
  if (fx.action === "guard") {
    return (
      <div
        className="dg-guard pointer-events-none absolute -inset-3 rounded-full border-2"
        style={{
          borderColor: `${color}cc`,
          background: `radial-gradient(circle, transparent 55%, ${color}33 82%, ${color}55)`,
          boxShadow: `0 0 22px ${color}66, inset 0 0 18px ${color}44`,
        }}
      />
    );
  }
  // focus — chakra motes rising
  return (
    <div className="pointer-events-none absolute -inset-2">
      {[...Array(7)].map((_, i) => (
        <span
          key={i}
          className="dg-focus-p absolute bottom-0 rounded-full"
          style={{
            left: `${10 + i * 12}%`,
            width: 5,
            height: 5 + (i % 3) * 4,
            background: color,
            boxShadow: `0 0 8px ${color}`,
            animationDelay: `${(i % 4) * 0.1}s`,
          }}
        />
      ))}
    </div>
  );
}
