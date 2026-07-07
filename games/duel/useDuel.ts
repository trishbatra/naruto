"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ROSTER_FIGHTERS, type Fighter } from "@/components/pixel/fighters";
import { loadHighScore, saveHighScore } from "@/games/shared/storage";
import {
  DUEL_HS_KEY,
  MAX_CHARGE,
  makeCombatant,
  pickEnemyAction,
  resolveAction,
} from "./engine";
import type { Combatant, DuelAction, DuelEvent, DuelState, DuelStatus } from "./types";

/** How long the enemy "thinks" before countering, in ms. Tunes the pacing. */
const ENEMY_DELAY = 750;
const MAX_LOG = 30;

function randomEnemy(exceptId: string): Fighter {
  const pool = ROSTER_FIGHTERS.filter((f) => f.id !== exceptId);
  return pool[Math.floor(Math.random() * pool.length)] ?? ROSTER_FIGHTERS[0];
}

/**
 * Headless turn-based duel controller. The player picks a move; the enemy
 * auto-responds after {@link ENEMY_DELAY}. `busy` is true across that whole
 * exchange so the UI can lock its buttons. All combat math lives in engine.ts.
 */
export function useDuel(): DuelState {
  const [status, setStatus] = useState<DuelStatus>("select");
  const [player, setPlayer] = useState<Combatant | null>(null);
  const [enemy, setEnemy] = useState<Combatant | null>(null);
  const [log, setLog] = useState<DuelEvent[]>([]);
  const [turn, setTurn] = useState(1);
  const [busy, setBusy] = useState(false);

  // Refs mirror the latest combatant state so the async enemy turn reads fresh
  // values without stale closures.
  const playerRef = useRef<Combatant | null>(null);
  const enemyRef = useRef<Combatant | null>(null);
  const pendingRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setP = useCallback((c: Combatant) => {
    playerRef.current = c;
    setPlayer(c);
  }, []);
  const setE = useCallback((c: Combatant) => {
    enemyRef.current = c;
    setEnemy(c);
  }, []);

  const pushEvent = useCallback((e: DuelEvent) => {
    setLog((prev) => [...prev, e].slice(-MAX_LOG));
  }, []);

  useEffect(() => {
    return () => {
      if (pendingRef.current) clearTimeout(pendingRef.current);
    };
  }, []);

  const choose = useCallback(
    (fighterId: string) => {
      const you = ROSTER_FIGHTERS.find((f) => f.id === fighterId);
      if (!you) return;
      setP(makeCombatant(you));
      setE(makeCombatant(randomEnemy(fighterId)));
      setLog([]);
      setTurn(1);
      setBusy(false);
      setStatus("fighting");
    },
    [setP, setE]
  );

  const act = useCallback(
    (action: DuelAction, jutsu?: string) => {
      if (status !== "fighting" || busy) return;
      const p0 = playerRef.current;
      const e0 = enemyRef.current;
      if (!p0 || !e0) return;

      setBusy(true);

      // --- player's turn resolves immediately ---
      const pr = resolveAction("player", action, p0, e0, jutsu);
      setP(pr.attacker);
      setE(pr.defender);
      pushEvent(pr.event);

      if (pr.defender.hp <= 0) {
        setStatus("won");
        saveHighScore(DUEL_HS_KEY, loadHighScore(DUEL_HS_KEY) + 1);
        setBusy(false);
        return;
      }

      // --- enemy counters after a beat ---
      pendingRef.current = setTimeout(() => {
        const p1 = playerRef.current!;
        const e1 = enemyRef.current!;
        const enemyMove = pickEnemyAction(e1, p1);
        const er = resolveAction("enemy", enemyMove, e1, p1);
        setE(er.attacker);
        setP(er.defender);
        pushEvent(er.event);

        if (er.defender.hp <= 0) {
          setStatus("lost");
        } else {
          setTurn((t) => t + 1);
        }
        setBusy(false);
      }, ENEMY_DELAY);
    },
    [status, busy, setP, setE, pushEvent]
  );

  const restart = useCallback(() => {
    if (pendingRef.current) clearTimeout(pendingRef.current);
    playerRef.current = null;
    enemyRef.current = null;
    setStatus("select");
    setPlayer(null);
    setEnemy(null);
    setLog([]);
    setTurn(1);
    setBusy(false);
  }, []);

  return {
    status,
    roster: ROSTER_FIGHTERS,
    player,
    enemy,
    log,
    lastEvent: log[log.length - 1] ?? null,
    turn,
    busy,
    maxCharge: MAX_CHARGE,
    choose,
    act,
    restart,
  };
}
