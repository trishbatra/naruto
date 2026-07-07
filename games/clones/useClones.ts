"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { loadHighScore, saveHighScore } from "@/games/shared/storage";
import {
  CLONES_HS_KEY,
  GAME_MS,
  PENALTY,
  POP_MS,
  SPAWN_MS,
  emptyGrid,
  smashPoints,
  spawnTick,
} from "./engine";
import type { Cell, ClonesState, ClonesStatus } from "./types";

const TICK_MS = 60;

function now(): number {
  return typeof performance !== "undefined" ? performance.now() : Date.now();
}

/**
 * Headless "Shadow Clone Smash" controller: a fixed 30-second run where clones
 * spawn on a self-driving timer and expire on their own; the player smashes
 * them for points. Hitting the real ninja breaks the combo. Owns all timers.
 */
export function useClones(): ClonesState {
  const [status, setStatus] = useState<ClonesStatus>("idle");
  const [cells, setCells] = useState<Cell[]>(emptyGrid);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [comboPeak, setComboPeak] = useState(0);
  const [timeLeftMs, setTimeLeftMs] = useState(GAME_MS);
  const [lastHitAt, setLastHitAt] = useState(0);
  const [penaltyAt, setPenaltyAt] = useState(0);
  const [best, setBest] = useState(0);

  const cellsRef = useRef<Cell[]>(cells);
  const comboRef = useRef(0);
  const scoreRef = useRef(0);
  const deadlineRef = useRef(0);

  const spawnTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const clockTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const kickoffTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastSpawnRef = useRef(0);

  useEffect(() => setBest(loadHighScore(CLONES_HS_KEY)), []);

  const setCellsBoth = useCallback((c: Cell[]) => {
    cellsRef.current = c;
    setCells(c);
  }, []);

  const clearTimers = useCallback(() => {
    if (spawnTimer.current) clearInterval(spawnTimer.current);
    if (clockTimer.current) clearInterval(clockTimer.current);
    if (kickoffTimer.current) clearTimeout(kickoffTimer.current);
    spawnTimer.current = clockTimer.current = null;
    kickoffTimer.current = null;
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const finish = useCallback(() => {
    clearTimers();
    setCellsBoth(emptyGrid());
    setBest(saveHighScore(CLONES_HS_KEY, scoreRef.current));
    setStatus("done");
  }, [clearTimers, setCellsBoth]);

  const start = useCallback(() => {
    clearTimers();
    setCellsBoth(emptyGrid());
    setScore(0);
    scoreRef.current = 0;
    setCombo(0);
    comboRef.current = 0;
    setComboPeak(0);
    setTimeLeftMs(GAME_MS);
    setLastHitAt(0);
    setPenaltyAt(0);
    setStatus("playing");
    lastSpawnRef.current = 0;

    // Defer the ticking timers until after the idle→playing screen transition
    // settles. Starting the 60ms clock in the same tick as the status flip would
    // re-render the parent every frame and stall framer-motion's exit animation,
    // leaving the Arena unmounted. A short beat lets the swap complete; the 30s
    // race clock only starts once the timers do.
    kickoffTimer.current = setTimeout(() => {
      deadlineRef.current = Date.now() + GAME_MS;

      // Spawner: expire + spawn on its own cadence, independent of the clock.
      spawnTimer.current = setInterval(() => {
        setCellsBoth(spawnTick(cellsRef.current, now()));
      }, SPAWN_MS);

      // Clock: also expires stale pop-ups smoothly and ends the run.
      clockTimer.current = setInterval(() => {
        const remaining = deadlineRef.current - Date.now();
        if (remaining <= 0) {
          setTimeLeftMs(0);
          finish();
        } else {
          setTimeLeftMs(remaining);
          // Cheap self-expiry so pop-ups vanish between spawns too.
          setCellsBoth(spawnTickExpireOnly(cellsRef.current, now()));
        }
      }, TICK_MS);
    }, 480);
  }, [clearTimers, setCellsBoth, finish]);

  const smash = useCallback((index: number) => {
    if (status !== "playing") return;
    const cell = cellsRef.current[index];
    if (!cell || cell.kind === "empty" || cell.hit) return;

    if (cell.kind === "real") {
      // Struck the real ninja: penalty + combo reset.
      comboRef.current = 0;
      setCombo(0);
      scoreRef.current = Math.max(0, scoreRef.current - PENALTY);
      setScore(scoreRef.current);
      setPenaltyAt(now());
      // Duck them away immediately.
      const cleared = cellsRef.current.map((c) =>
        c.index === index ? { ...c, kind: "empty" as const, fighter: null, hit: false } : c
      );
      setCellsBoth(cleared);
      return;
    }

    // Clone smashed.
    const nc = comboRef.current + 1;
    comboRef.current = nc;
    setCombo(nc);
    setComboPeak((p) => Math.max(p, nc));
    scoreRef.current += smashPoints(nc - 1);
    setScore(scoreRef.current);
    setLastHitAt(now());
    // Mark hit (UI plays a burst; the next tick clears it).
    const hitCells = cellsRef.current.map((c) =>
      c.index === index ? { ...c, hit: true } : c
    );
    setCellsBoth(hitCells);
  }, [status, setCellsBoth]);

  const restart = useCallback(() => {
    clearTimers();
    setCellsBoth(emptyGrid());
    setScore(0);
    scoreRef.current = 0;
    setCombo(0);
    comboRef.current = 0;
    setComboPeak(0);
    setTimeLeftMs(GAME_MS);
    setStatus("idle");
  }, [clearTimers, setCellsBoth]);

  return {
    status,
    cells,
    score,
    combo,
    comboPeak,
    timeLeftMs,
    durationMs: GAME_MS,
    lastHitAt,
    penaltyAt,
    best,
    start,
    smash,
    restart,
  };
}

/** Expire stale/hit pop-ups without spawning new ones (used by the fast clock). */
function spawnTickExpireOnly(cells: Cell[], nowMs: number): Cell[] {
  let changed = false;
  const next = cells.map((c) => {
    if (c.kind !== "empty" && (c.hit || nowMs - c.spawnedAt >= POP_MS)) {
      changed = true;
      return { ...c, kind: "empty" as const, fighter: null, hit: false };
    }
    return c;
  });
  return changed ? next : cells;
}
