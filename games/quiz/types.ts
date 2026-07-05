import type { CharMeta } from "@/components/pixel/roster";

/** The three ways a question can quiz the player. */
export type QuizMode = "jutsu" | "village" | "silhouette";

export type QuizStatus = "idle" | "playing" | "answered" | "finished";

export type QuizQuestion = {
  /** The shinobi the player has to identify. */
  answer: CharMeta;
  /** Four candidate shinobi (includes `answer`), pre-shuffled for display. */
  options: CharMeta[];
  mode: QuizMode;
  /**
   * The clue to show for this question:
   * - `jutsu`    → a signature jutsu name ("Rasengan")
   * - `village`  → the home village ("Hidden Leaf")
   * - `silhouette` → the label for the prompt ("this shinobi"); the UI renders
   *   the answer's sprite darkened, so the clue text is just framing.
   */
  clue: string;
  /** Prompt label the UI can show above the clue, e.g. "Whose jutsu is this?" */
  prompt: string;
};

/** Everything the UI needs to render a quiz round. Returned by `useQuiz`. */
export type QuizState = {
  status: QuizStatus;
  mode: QuizMode;
  /** Null before the first `start()` / on the results screen. */
  question: QuizQuestion | null;
  /** 0-based index of the current question. */
  questionIndex: number;
  /** Total questions in a round. */
  total: number;
  score: number;
  streak: number;
  bestStreak: number;
  highScore: number;
  /** Whole seconds left on the current question (drives the timer ring). */
  timeLeft: number;
  /** Seconds a question starts with (for computing ring progress in the UI). */
  timeLimit: number;
  /**
   * The option id the player chose this question, or null while unanswered.
   * After answering, compare against `question.answer.id` to style right/wrong.
   */
  selectedId: string | null;
  /** Convenience: number of questions answered correctly so far. */
  correctCount: number;

  // ---- actions ----
  /** Begin a fresh round. Optionally switch mode. */
  start: (mode?: QuizMode) => void;
  /** Lock in an answer for the current question. No-op once answered. */
  answer: (charId: string) => void;
  /** Advance to the next question (or the results screen). */
  next: () => void;
  /** Alias for `start(mode)` — replay from the results screen. */
  restart: () => void;
  /** Switch mode without starting (only meaningful while idle/finished). */
  setMode: (mode: QuizMode) => void;
};

export const QUIZ_MODES: { id: QuizMode; label: string; blurb: string }[] = [
  { id: "jutsu", label: "By Jutsu", blurb: "Name the shinobi from their signature technique." },
  { id: "village", label: "By Village", blurb: "Match the shinobi to their hidden village." },
  { id: "silhouette", label: "Silhouette", blurb: "Identify the shinobi from their shadow alone." },
];
