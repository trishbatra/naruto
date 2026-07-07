"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Fighter } from "@/components/pixel/fighters";
import { loadHighScore, saveHighScore } from "@/games/shared/storage";
import { CLASH_HS_KEY, DEFAULTS, MASH_POWER } from "./engine";
import type { ClashState, ClashStatus } from "./types";

export function useClash(): ClashState {
  const [status, setStatus] = useState<ClashStatus>("select");
  const [player, setPlayer] = useState<Fighter | null>(null);
  const [rival, setRival] = useState<Fighter | null>(null);
  const [position, setPosition] = useState(50);
  const [timeLeftMs, setTimeLeftMs] = useState(DEFAULTS.durationMs);
  const [countdown, setCountdown] = useState(3);
  const [best, setBest] = useState(0);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const countdownTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const streakRef = useRef(0);

  useEffect(() => {
    setBest(loadHighScore(CLASH_HS_KEY));
  }, []);

  const clearTimers = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
    timerRef.current = null;
    countdownTimerRef.current = null;
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const restart = useCallback(() => {
    clearTimers();
    setPlayer(null);
    setRival(null);
    setPosition(50);
    setTimeLeftMs(DEFAULTS.durationMs);
    setCountdown(3);
    setStatus("select");
  }, [clearTimers]);

  const startFight = useCallback(() => {
    setStatus("fighting");
    setPosition(50);
    setTimeLeftMs(DEFAULTS.durationMs);

    let elapsed = 0;
    timerRef.current = setInterval(() => {
      elapsed += DEFAULTS.tickMs;
      setTimeLeftMs((prev) => {
        const next = prev - DEFAULTS.tickMs;
        if (next <= 0) {
          clearTimers();
          setStatus("lost");
          streakRef.current = 0;
          return 0;
        }
        return next;
      });

      setPosition((prev) => {
        // AI pushes toward 100. Over time, AI push increases slightly to add difficulty.
        const difficultyMultiplier = 1 + (elapsed / DEFAULTS.durationMs) * 0.8;
        const next = prev + DEFAULTS.rivalTickShift * difficultyMultiplier;

        if (next >= 100) {
          clearTimers();
          setStatus("lost");
          streakRef.current = 0;
          return 100;
        }
        return next;
      });
    }, DEFAULTS.tickMs);
  }, [clearTimers]);

  const start = useCallback(
    (chosenPlayer: Fighter, chosenRival: Fighter) => {
      clearTimers();
      setPlayer(chosenPlayer);
      setRival(chosenRival);
      setStatus("countdown");
      setCountdown(3);

      let count = 3;
      countdownTimerRef.current = setInterval(() => {
        count -= 1;
        if (count <= 0) {
          clearInterval(countdownTimerRef.current!);
          countdownTimerRef.current = null;
          startFight();
        } else {
          setCountdown(count);
        }
      }, 1000);
    },
    [clearTimers, startFight]
  );

  const mash = useCallback(() => {
    if (status !== "fighting") return;

    setPosition((prev) => {
      const next = Math.max(0, prev - MASH_POWER);
      if (next <= 0) {
        clearTimers();
        setStatus("won");
        const nextStreak = streakRef.current + 1;
        streakRef.current = nextStreak;
        setBest(saveHighScore(CLASH_HS_KEY, nextStreak));
        return 0;
      }
      return next;
    });
  }, [status, clearTimers]);

  return {
    status,
    player,
    rival,
    position,
    timeLeftMs,
    durationMs: DEFAULTS.durationMs,
    countdown,
    best,
    start,
    mash,
    restart,
  };
}
