"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ROSTER_FIGHTERS, type Fighter } from "@/components/pixel/fighters";
import { loadHighScore, saveHighScore } from "@/games/shared/storage";
import {
  COUNTDOWN_FROM,
  RACE_MS,
  RAMEN_HS_KEY,
  SLURPS_PER_BOWL,
  addSlurps,
  judge,
  makeSide,
  nextCombo,
  rivalInterval,
  slurpValue,
} from "./engine";
import type { RamenResult, RamenSide, RamenState, RamenStatus } from "./types";

const TICK_MS = 50;

function randomRival(exceptId: string): Fighter {
  const pool = ROSTER_FIGHTERS.filter((f) => f.id !== exceptId);
  return pool[Math.floor(Math.random() * pool.length)] ?? ROSTER_FIGHTERS[0];
}

/**
 * Headless Ichiraku masher controller: select → 3·2·1 countdown → a fixed
 * eating race where the player slurps on every tap and the rival auto-eats on a
 * jittered timer. Owns all timers and combo logic; the UI just reacts to state.
 */
export function useRamen(): RamenState {
  const [status, setStatus] = useState<RamenStatus>("select");
  const [you, setYou] = useState<RamenSide | null>(null);
  const [rival, setRival] = useState<RamenSide | null>(null);
  const [countdown, setCountdown] = useState(0);
  const [timeLeftMs, setTimeLeftMs] = useState(RACE_MS);
  const [combo, setCombo] = useState(0);
  const [comboPeak, setComboPeak] = useState(0);
  const [lastSlurpAt, setLastSlurpAt] = useState(0);
  const [result, setResult] = useState<RamenResult | null>(null);
  const [highScore, setHighScore] = useState(0);

  const youRef = useRef<RamenSide | null>(null);
  const rivalRef = useRef<RamenSide | null>(null);
  const comboRef = useRef(0);
  const lastClickRef = useRef(0);
  const deadlineRef = useRef(0);

  const raceTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const rivalTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cdTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => setHighScore(loadHighScore(RAMEN_HS_KEY)), []);

  const clearTimers = useCallback(() => {
    if (raceTimer.current) clearInterval(raceTimer.current);
    if (rivalTimer.current) clearTimeout(rivalTimer.current);
    if (cdTimer.current) clearInterval(cdTimer.current);
    raceTimer.current = rivalTimer.current = cdTimer.current = null;
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const setYouSide = useCallback((s: RamenSide) => {
    youRef.current = s;
    setYou(s);
  }, []);
  const setRivalSide = useCallback((s: RamenSide) => {
    rivalRef.current = s;
    setRival(s);
  }, []);

  const finish = useCallback(() => {
    clearTimers();
    const y = youRef.current;
    const r = rivalRef.current;
    if (y && r) {
      setResult(judge(y, r));
      setHighScore(saveHighScore(RAMEN_HS_KEY, y.bowls));
    }
    setStatus("done");
  }, [clearTimers]);

  // The rival eats on a self-rescheduling jittered timer during the race.
  const scheduleRival = useCallback(() => {
    rivalTimer.current = setTimeout(() => {
      const r = rivalRef.current;
      if (r) setRivalSide(addSlurps(r, 1));
      scheduleRival();
    }, rivalInterval());
  }, [setRivalSide]);

  const beginRace = useCallback(() => {
    setStatus("eating");
    deadlineRef.current = Date.now() + RACE_MS;
    setTimeLeftMs(RACE_MS);
    raceTimer.current = setInterval(() => {
      const remaining = deadlineRef.current - Date.now();
      if (remaining <= 0) {
        setTimeLeftMs(0);
        finish();
      } else {
        setTimeLeftMs(remaining);
      }
    }, TICK_MS);
    scheduleRival();
  }, [finish, scheduleRival]);

  const choose = useCallback(
    (fighterId: string) => {
      const you0 = ROSTER_FIGHTERS.find((f) => f.id === fighterId);
      if (!you0) return;
      clearTimers();
      setYouSide(makeSide(you0));
      setRivalSide(makeSide(randomRival(fighterId)));
      setResult(null);
      setCombo(0);
      comboRef.current = 0;
      setComboPeak(0);
      lastClickRef.current = 0;

      // 3 · 2 · 1 · go. Drive the countdown from a local so the interval's
      // side-effects (clear + beginRace) never live inside a setState updater —
      // Strict Mode double-invokes updaters and would otherwise start the race
      // twice (two race timers + two rival tickers).
      let c = COUNTDOWN_FROM;
      setStatus("countdown");
      setCountdown(c);
      cdTimer.current = setInterval(() => {
        c -= 1;
        if (c <= 0) {
          if (cdTimer.current) clearInterval(cdTimer.current);
          cdTimer.current = null;
          setCountdown(0);
          beginRace();
        } else {
          setCountdown(c);
        }
      }, 1000);
    },
    [clearTimers, setYouSide, setRivalSide, beginRace]
  );

  const slurp = useCallback(() => {
    if (status !== "eating") return;
    const y = youRef.current;
    if (!y) return;

    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    const gap = lastClickRef.current === 0 ? Infinity : now - lastClickRef.current;
    lastClickRef.current = now;

    const nc = nextCombo(comboRef.current, gap);
    comboRef.current = nc;
    setCombo(nc);
    setComboPeak((p) => Math.max(p, nc));

    setYouSide(addSlurps(y, slurpValue(nc)));
    setLastSlurpAt(now);
  }, [status, setYouSide]);

  const restart = useCallback(() => {
    clearTimers();
    youRef.current = null;
    rivalRef.current = null;
    comboRef.current = 0;
    lastClickRef.current = 0;
    setStatus("select");
    setYou(null);
    setRival(null);
    setResult(null);
    setCombo(0);
    setComboPeak(0);
    setTimeLeftMs(RACE_MS);
    setCountdown(0);
  }, [clearTimers]);

  return {
    status,
    roster: ROSTER_FIGHTERS,
    you,
    rival,
    countdown,
    timeLeftMs,
    durationMs: RACE_MS,
    slurpsPerBowl: SLURPS_PER_BOWL,
    combo,
    comboPeak,
    lastSlurpAt,
    result,
    highScore,
    choose,
    slurp,
    restart,
  };
}
