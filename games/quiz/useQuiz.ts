"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { loadHighScore, saveHighScore } from "@/games/shared/storage";
import {
  QUESTIONS_PER_ROUND,
  QUIZ_HS_KEY,
  SECONDS_PER_QUESTION,
  buildRound,
  scoreAnswer,
  streakMultiplier,
} from "./engine";
import type { QuizMode, QuizQuestion, QuizState } from "./types";

const TICK_MS = 100;

/**
 * Headless quiz controller. Owns all game state, scoring and the per-question
 * countdown; returns a flat {@link QuizState} object the UI renders against.
 * No presentation concerns live here.
 */
export function useQuiz(initialMode: QuizMode = "jutsu"): QuizState {
  const [mode, setModeState] = useState<QuizMode>(initialMode);
  const [status, setStatus] = useState<QuizState["status"]>("idle");
  const [round, setRound] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [timeLeftMs, setTimeLeftMs] = useState(SECONDS_PER_QUESTION * 1000);
  const [highScore, setHighScore] = useState(0);

  // Load the persisted high score once, on the client only.
  useEffect(() => setHighScore(loadHighScore(QUIZ_HS_KEY)), []);

  const question = round[index] ?? null;

  // ---- per-question countdown -------------------------------------------
  const deadlineRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Declared before the timer effect can reference it.
  const commitAnswer = useRef<(charId: string | null) => void>(() => {});

  const startTimer = useCallback(() => {
    stopTimer();
    deadlineRef.current = Date.now() + SECONDS_PER_QUESTION * 1000;
    setTimeLeftMs(SECONDS_PER_QUESTION * 1000);
    timerRef.current = setInterval(() => {
      const remaining = deadlineRef.current - Date.now();
      if (remaining <= 0) {
        setTimeLeftMs(0);
        stopTimer();
        commitAnswer.current(null); // ran out of time → counts as a miss
      } else {
        setTimeLeftMs(remaining);
      }
    }, TICK_MS);
  }, [stopTimer]);

  useEffect(() => stopTimer, [stopTimer]);

  // Refs are the source of truth for values we read-modify-write; state is only
  // for rendering. This keeps every setState updater pure, so React 19 Strict
  // Mode double-invoking updaters can't double-count score/streak or spin up a
  // second countdown interval.
  const scoreRef = useRef(0);
  const streakRef = useRef(0);
  const indexRef = useRef(0);
  const answeredRef = useRef(true); // true = not currently accepting an answer

  // ---- answering ---------------------------------------------------------
  const answer = useCallback(
    (charId: string | null) => {
      // One answer per question — guards double-clicks and the timer/click race.
      if (answeredRef.current) return;
      answeredRef.current = true;
      stopTimer();

      const q = round[indexRef.current];
      const correct = charId != null && !!q && charId === q.answer.id;
      setSelectedId(charId);

      if (correct) {
        const remaining = Math.max(0, deadlineRef.current - Date.now());
        const ns = streakRef.current + 1;
        streakRef.current = ns;
        scoreRef.current += Math.round(scoreAnswer(remaining) * streakMultiplier(ns));
        setStreak(ns);
        setScore(scoreRef.current);
        setBestStreak((b) => Math.max(b, ns));
        setCorrectCount((c) => c + 1);
      } else {
        streakRef.current = 0;
        setStreak(0);
      }
      setStatus("answered");
    },
    [round, stopTimer]
  );
  commitAnswer.current = answer;

  // ---- flow --------------------------------------------------------------
  const start = useCallback(
    (nextMode?: QuizMode) => {
      const m = nextMode ?? mode;
      setModeState(m);
      setRound(buildRound(m));
      indexRef.current = 0;
      scoreRef.current = 0;
      streakRef.current = 0;
      answeredRef.current = false;
      setIndex(0);
      setScore(0);
      setStreak(0);
      setBestStreak(0);
      setCorrectCount(0);
      setSelectedId(null);
      setStatus("playing");
      startTimer();
    },
    [mode, startTimer]
  );

  const next = useCallback(() => {
    if (!answeredRef.current) return; // only advance from an answered question
    const nextIndex = indexRef.current + 1;
    if (nextIndex >= QUESTIONS_PER_ROUND) {
      setHighScore(saveHighScore(QUIZ_HS_KEY, scoreRef.current));
      setStatus("finished");
      return;
    }
    indexRef.current = nextIndex;
    answeredRef.current = false;
    setIndex(nextIndex);
    setSelectedId(null);
    setStatus("playing");
    startTimer();
  }, [startTimer]);

  const restart = useCallback(() => start(mode), [start, mode]);

  const setMode = useCallback((m: QuizMode) => setModeState(m), []);

  return {
    status,
    mode,
    question,
    questionIndex: index,
    total: QUESTIONS_PER_ROUND,
    score,
    streak,
    bestStreak,
    highScore,
    timeLeft: Math.ceil(timeLeftMs / 1000),
    timeLimit: SECONDS_PER_QUESTION,
    selectedId,
    correctCount,
    start,
    answer: (id: string) => answer(id),
    next,
    restart,
    setMode,
  };
}
