"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { loadHighScore, saveHighScore } from "@/games/shared/storage";
import { DEFAULTS, SAGE_HS_KEY } from "./engine";
import type { SageState, SageStatus } from "./types";

export function useSage(): SageState {
  const [status, setStatus] = useState<SageStatus>("idle");
  const [balance, setBalance] = useState(0);
  const [sageChakra, setSageChakra] = useState(0);
  const [stability, setStability] = useState(100);
  const [timeLeftMs, setTimeLeftMs] = useState(DEFAULTS.durationMs);
  const [best, setBest] = useState(0);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const countdownTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const scoreRef = useRef(0);

  useEffect(() => {
    setBest(loadHighScore(SAGE_HS_KEY));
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
    setBalance(0);
    setSageChakra(0);
    setStability(100);
    setTimeLeftMs(DEFAULTS.durationMs);
    setStatus("idle");
  }, [clearTimers]);

  const startTraining = useCallback(() => {
    setStatus("balancing");
    setBalance(0);
    setSageChakra(0);
    setStability(100);
    setTimeLeftMs(DEFAULTS.durationMs);

    let currentChakra = 0;
    let currentStability = 100;

    timerRef.current = setInterval(() => {
      // 1. Tick Time
      setTimeLeftMs((prev) => {
        const next = prev - DEFAULTS.tickMs;
        if (next <= 0) {
          clearTimers();
          setStatus("frog"); // ran out of time, failed to balance
          return 0;
        }
        return next;
      });

      // 2. Dynamic Drift
      setBalance((prev) => {
        // Drift direction changes randomly, plus some natural pull away from center
        const pull = prev * 0.05; // gravity pull away from center
        const drift = (Math.random() - 0.5) * DEFAULTS.maxDrift;
        const next = Math.max(-100, Math.min(100, prev + drift + pull));
        
        const isSweet = Math.abs(next) <= DEFAULTS.sweetZone;

        // 3. Update stability & chakra inside the setter to sync with balance
        if (isSweet) {
          currentStability = Math.min(100, currentStability + 3);
          currentChakra = Math.min(100, currentChakra + 4);
        } else {
          currentStability = Math.max(0, currentStability - 6);
          // Chakra slowly drains outside the sweet spot
          currentChakra = Math.max(0, currentChakra - 1.5);
        }

        setStability(currentStability);
        setSageChakra(currentChakra);

        if (currentStability <= 0) {
          clearTimers();
          setStatus("frog");
        } else if (currentChakra >= 100) {
          clearTimers();
          setStatus("sageMode");
          // High score is based on remaining time (faster balance is better)
          const timeScore = Math.floor(timeLeftMs / 1000);
          setBest(saveHighScore(SAGE_HS_KEY, timeScore));
        }

        return next;
      });
    }, DEFAULTS.tickMs);
  }, [clearTimers, timeLeftMs]);

  const start = useCallback(() => {
    clearTimers();
    setStatus("countdown");
    setTimeLeftMs(DEFAULTS.durationMs);

    let count = 3;
    countdownTimerRef.current = setInterval(() => {
      count -= 1;
      if (count <= 0) {
        clearInterval(countdownTimerRef.current!);
        countdownTimerRef.current = null;
        startTraining();
      }
    }, 1000);
  }, [clearTimers, startTraining]);

  const shiftLeft = useCallback(() => {
    if (status !== "balancing") return;
    setBalance((prev) => Math.max(-100, prev - DEFAULTS.correction));
  }, [status]);

  const shiftRight = useCallback(() => {
    if (status !== "balancing") return;
    setBalance((prev) => Math.min(100, prev + DEFAULTS.correction));
  }, [status]);

  return {
    status,
    balance,
    sageChakra,
    stability,
    timeLeftMs,
    best,
    start,
    shiftLeft,
    shiftRight,
    restart,
  };
}
