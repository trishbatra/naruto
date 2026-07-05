import { ROSTER, type CharMeta } from "@/components/pixel/roster";
import type { QuizMode, QuizQuestion } from "./types";

export const QUESTIONS_PER_ROUND = 10;
export const SECONDS_PER_QUESTION = 12;
export const OPTIONS_PER_QUESTION = 4;

/** Scoring: base per correct answer + a bonus for answering quickly. */
export const BASE_POINTS = 100;
export const TIME_BONUS_MAX = 100; // full bonus for an instant answer, decaying to 0

const PROMPTS: Record<QuizMode, string> = {
  jutsu: "Whose jutsu is this?",
  village: "Which shinobi hails from here?",
  silhouette: "Who casts this shadow?",
};

function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function clueFor(mode: QuizMode, c: CharMeta): string {
  switch (mode) {
    case "jutsu":
      return c.jutsu;
    case "village":
      return c.village;
    case "silhouette":
      return c.name; // used as the accessible label; UI shows the dark sprite
  }
}

/**
 * Build one question: pick an answer, then draw distractors. For the `village`
 * mode we deliberately avoid other shinobi from the *same* village so the
 * question always has exactly one correct answer.
 */
function buildQuestion(mode: QuizMode, answer: CharMeta, pool: CharMeta[]): QuizQuestion {
  const distractorPool = pool.filter((c) => {
    if (c.id === answer.id) return false;
    if (mode === "village") return c.village !== answer.village;
    if (mode === "jutsu") return c.jutsu !== answer.jutsu;
    return true;
  });
  const distractors = shuffle(distractorPool).slice(0, OPTIONS_PER_QUESTION - 1);
  const options = shuffle([answer, ...distractors]);
  return {
    answer,
    options,
    mode,
    clue: clueFor(mode, answer),
    prompt: PROMPTS[mode],
  };
}

/** Generate a full round of unique-answer questions. */
export function buildRound(mode: QuizMode): QuizQuestion[] {
  const answers = shuffle(ROSTER).slice(0, QUESTIONS_PER_ROUND);
  return answers.map((answer) => buildQuestion(mode, answer, ROSTER));
}

/**
 * Points awarded for a correct answer given how much time was left.
 * `timeLeftMs` is the remaining time in milliseconds when the player answered.
 */
export function scoreAnswer(timeLeftMs: number): number {
  const frac = Math.max(0, Math.min(1, timeLeftMs / (SECONDS_PER_QUESTION * 1000)));
  return BASE_POINTS + Math.round(TIME_BONUS_MAX * frac);
}

/** Streaks of 3+ multiply the awarded points (1x, then +0.5x per extra tier). */
export function streakMultiplier(streak: number): number {
  if (streak < 3) return 1;
  return 1 + Math.floor(streak / 3) * 0.5;
}

export const QUIZ_HS_KEY = "quiz";
