"use client";

/**
 * PLACEHOLDER UI — owned by the UI/UX subagent (see games/CONTRACT.md).
 * Functional but plain; renders the full `DuelState` contract. Replace freely.
 */

import PixelNinja from "@/components/pixel/PixelNinja";
import { DUEL_ACTIONS, type Combatant, type DuelState } from "@/games/duel/types";

function HpBar({ c }: { c: Combatant }) {
  const pct = Math.round((c.hp / c.maxHp) * 100);
  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-xs text-foreground/70">
        <span className="font-display" style={{ color: c.fighter.accent }}>
          {c.fighter.short}
        </span>
        <span>{c.hp} HP</span>
      </div>
      <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-black/50">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${pct}%`, background: c.fighter.accent }}
        />
      </div>
      <div className="mt-1 text-[10px] text-gold/70">Charge: {"◆".repeat(c.charge) || "—"}</div>
    </div>
  );
}

export default function DuelGame({ duel }: { duel: DuelState }) {
  const { status, roster, player, enemy, log, turn, busy } = duel;

  if (status === "select") {
    return (
      <div className="mx-auto max-w-3xl">
        <p className="mb-4 text-center text-sm text-foreground/60">Choose your fighter</p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6">
          {roster.map((f) => (
            <button
              key={f.id}
              onClick={() => duel.choose(f.id)}
              className="flex flex-col items-center gap-1 rounded-lg border border-gold-dim/25 bg-black/25 p-2 transition-all hover:-translate-y-0.5 hover:border-vermillion-bright"
              title={f.name}
            >
              <span className="grid h-12 w-full place-items-end overflow-hidden">
                <PixelNinja id={f.id} scale={3.2} anim={f.anim} name={f.name} team={f.team} village={f.village} />
              </span>
              <span className="text-[9px] text-foreground/70">{f.short}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (!player || !enemy) return null;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="grid grid-cols-2 items-end gap-6">
        <div className="space-y-3">
          <HpBar c={player} />
          <div className="grid h-24 place-items-end overflow-hidden">
            <PixelNinja id={player.fighter.id} scale={5} anim={player.fighter.anim} name={player.fighter.name} team={player.fighter.team} village={player.fighter.village} />
          </div>
        </div>
        <div className="space-y-3">
          <HpBar c={enemy} />
          <div className="grid h-24 scale-x-[-1] place-items-end overflow-hidden">
            <PixelNinja id={enemy.fighter.id} scale={5} anim={enemy.fighter.anim} name={enemy.fighter.name} team={enemy.fighter.team} village={enemy.fighter.village} />
          </div>
        </div>
      </div>

      {status === "fighting" ? (
        <div className="grid grid-cols-3 gap-3">
          {DUEL_ACTIONS.map((a) => (
            <button
              key={a.id}
              disabled={busy}
              onClick={() => duel.act(a.id)}
              className="rounded-lg border border-gold-dim/30 px-3 py-3 text-center transition-colors hover:border-vermillion-bright disabled:opacity-40"
              title={a.hint}
            >
              <span className="font-kanji block text-vermillion-bright">{a.kanji}</span>
              <span className="text-xs text-foreground">{a.label}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="text-center">
          <h2 className="font-display text-3xl" style={{ color: status === "won" ? "#5fd08a" : "#e2554a" }}>
            {status === "won" ? "Victory!" : "Defeated…"}
          </h2>
          <button onClick={() => duel.restart()} className="mt-4 rounded-full border-2 border-vermillion-bright/70 px-7 py-2.5 text-sm uppercase tracking-[0.2em] text-foreground hover:bg-vermillion/20">
            New duel
          </button>
        </div>
      )}

      <div className="max-h-32 overflow-y-auto rounded-lg border border-gold-dim/20 bg-black/30 p-3 text-xs text-foreground/70">
        <div className="mb-1 text-[10px] uppercase tracking-widest text-foreground/40">Turn {turn}</div>
        {log.slice(-6).map((e) => (
          <p key={e.id} className={e.kind === "crit" ? "text-vermillion-bright" : ""}>
            {e.text}
          </p>
        ))}
      </div>
    </div>
  );
}
