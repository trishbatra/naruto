"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { loadHighScore, saveHighScore } from "@/games/shared/storage";
import {
  KUNAI_HS_KEY,
  RESULT_MS,
  START_LIVES,
  closeMs,
  judgeTap,
  makeTarget,
  points,
} from "./engine";
import type { HitKind, KunaiState, KunaiStatus, Target } from "./types";

function now(): number {
  return typeof performance !== "undefined" ? performance.now() : Date.now();
}

/**
 * Headless "Kunai Reaction" controller. Each round arms a ring that closes over
 * closeMs(round) via requestAnimationFrame; tapping judges the current progress.
 * Reaching progress 1 without a tap is an automatic miss (a lost life). Owns the
 * animation frame + the result-reveal timer.
 */
export function useKunai(): KunaiState {
  const [status, setStatus] = useState<KunaiStatus>("idle");
  const [ringProgress, setRingProgress] = useState(0);
  const [target, setTarget] = useState<Target>(() => makeTarget(1));
  const [lastHit, setLastHit] = useState<HitKind | null>(null);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(START_LIVES);
  const [round, setRound] = useState(0);
  const [lastThrowAt, setLastThrowAt] = useState(0);
  const [best, setBest] = useState(0);

  const statusRef = useRef<KunaiStatus>("idle");
  const targetRef = useRef<Target>(target);
  const progressRef = useRef(0);
  const roundRef = useRef(0);
  const livesRef = useRef(START_LIVES);
  const streakRef = useRef(0);
  const scoreRef = useRef(0);
  const startTimeRef = useRef(0);
  const durationRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const resultTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => setBest(loadHighScore(KUNAI_HS_KEY)), []);

  const setStatusBoth = useCallback((s: KunaiStatus) => {
    statusRef.current = s;
    setStatus(s);
  }, []);

  const stopRaf = useCallback(() => {
    if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
  }, []);

  const clearAll = useCallback(() => {
    stopRaf();
    if (resultTimer.current) clearTimeout(resultTimer.current);
    resultTimer.current = null;
  }, [stopRaf]);

  useEffect(() => clearAll, [clearAll]);

  // Forward-declared so armRound and the miss path can call each other.
  const armRoundRef = useRef<() => void>(() => {});
  const endRunRef = useRef<() => void>(() => {});

  const endRun = useCallback(() => {
    clearAll();
    setBest(saveHighScore(KUNAI_HS_KEY, scoreRef.current));
    setStatusBoth("gameover");
  }, [clearAll, setStatusBoth]);
  endRunRef.current = endRun;

  // Shared handling for both a whiffed throw and a timed-out ring. Declared
  // before armRound (which references it); it re-arms / ends via refs to dodge
  // the mutual-recursion ordering.
  const registerMiss = useCallback(() => {
    stopRaf();
    streakRef.current = 0;
    setStreak(0);
    setLastHit("miss");
    setLastThrowAt(now());
    const remaining = livesRef.current - 1;
    livesRef.current = remaining;
    setLives(remaining);
    setStatusBoth("result");

    resultTimer.current = setTimeout(() => {
      if (remaining <= 0) endRunRef.current();
      else armRoundRef.current();
    }, RESULT_MS);
  }, [stopRaf, setStatusBoth]);

  const armRound = useCallback(() => {
    const r = roundRef.current + 1;
    roundRef.current = r;
    setRound(r);

    const t = makeTarget(r);
    targetRef.current = t;
    setTarget(t);

    progressRef.current = 0;
    setRingProgress(0);
    durationRef.current = closeMs(r);
    startTimeRef.current = now();
    setStatusBoth("arming");

    const frame = () => {
      const elapsed = now() - startTimeRef.current;
      const p = Math.min(1, elapsed / durationRef.current);
      progressRef.current = p;
      setRingProgress(p);
      if (p >= 1) {
        // Ran out the ring without throwing — a miss.
        rafRef.current = null;
        registerMiss();
        return;
      }
      rafRef.current = requestAnimationFrame(frame);
    };
    rafRef.current = requestAnimationFrame(frame);
  }, [setStatusBoth, registerMiss]);
  armRoundRef.current = armRound;

  const start = useCallback(() => {
    clearAll();
    roundRef.current = 0;
    livesRef.current = START_LIVES;
    streakRef.current = 0;
    scoreRef.current = 0;
    setLives(START_LIVES);
    setStreak(0);
    setBestStreak(0);
    setScore(0);
    setLastHit(null);
    armRound();
  }, [clearAll, armRound]);

  const tap = useCallback(() => {
    if (statusRef.current !== "arming") return;
    const kind = judgeTap(progressRef.current, targetRef.current);
    stopRaf();

    if (kind === "miss") {
      registerMiss();
      return;
    }

    // A hit — bump streak, score, and reveal.
    const s = streakRef.current + 1;
    streakRef.current = s;
    setStreak(s);
    setBestStreak((b) => Math.max(b, s));
    scoreRef.current += points(kind, s - 1);
    setScore(scoreRef.current);
    setLastHit(kind);
    setLastThrowAt(now());
    setStatusBoth("result");

    resultTimer.current = setTimeout(() => armRoundRef.current(), RESULT_MS);
  }, [stopRaf, registerMiss, setStatusBoth]);

  const restart = useCallback(() => {
    clearAll();
    roundRef.current = 0;
    setStatusBoth("idle");
    setRingProgress(0);
    setLastHit(null);
    setStreak(0);
    setScore(0);
    setLives(START_LIVES);
    livesRef.current = START_LIVES;
    streakRef.current = 0;
    scoreRef.current = 0;
  }, [clearAll, setStatusBoth]);

  return {
    status,
    ringProgress,
    target,
    lastHit,
    streak,
    bestStreak,
    score,
    lives,
    maxLives: START_LIVES,
    round,
    lastThrowAt,
    best,
    start,
    tap,
    restart,
  };
}
