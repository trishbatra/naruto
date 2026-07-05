"use client";

/**
 * PLACEHOLDER UI — owned by the UI/UX subagent (see games/CONTRACT.md).
 * Fully functional but deliberately plain: it renders every field of the
 * `QuizState` contract so the game is playable now and the animated version can
 * be dropped in without touching any logic. Replace freely; keep the props.
 */

import PixelNinja from "@/components/pixel/PixelNinja";
import { QUIZ_MODES, type QuizState } from "@/games/quiz/types";

export default function QuizGame({ quiz }: { quiz: QuizState }) {
  const {
    status,
    question,
    questionIndex,
    total,
    score,
    streak,
    highScore,
    timeLeft,
    timeLimit,
    selectedId,
    correctCount,
  } = quiz;

  if (status === "idle") {
    return (
      <div className="mx-auto max-w-md space-y-6 text-center">
        <p className="text-sm text-foreground/60">Choose a mode:</p>
        <div className="space-y-3">
          {QUIZ_MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => quiz.start(m.id)}
              className="block w-full rounded-lg border border-gold-dim/30 bg-black/25 px-5 py-3 text-left transition-colors hover:border-vermillion-bright"
            >
              <span className="font-display text-foreground">{m.label}</span>
              <span className="mt-1 block text-xs text-foreground/50">{m.blurb}</span>
            </button>
          ))}
        </div>
        <p className="text-xs text-foreground/40">Best score: {highScore}</p>
      </div>
    );
  }

  if (status === "finished") {
    return (
      <div className="mx-auto max-w-md space-y-4 text-center">
        <h2 className="font-display text-3xl text-foreground">Round complete</h2>
        <p className="text-foreground/70">
          {correctCount}/{total} correct · {score} points
        </p>
        <p className="text-xs text-foreground/40">Best: {highScore}</p>
        <button
          onClick={() => quiz.restart()}
          className="rounded-full border-2 border-vermillion-bright/70 px-7 py-3 text-sm uppercase tracking-[0.2em] text-foreground hover:bg-vermillion/20"
        >
          Play again
        </button>
      </div>
    );
  }

  if (!question) return null;
  const answered = status === "answered";

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div className="flex items-center justify-between text-xs text-foreground/50">
        <span>
          Q{questionIndex + 1}/{total}
        </span>
        <span>Score {score}</span>
        <span>Streak {streak}</span>
        <span className={timeLeft <= 3 ? "text-vermillion-bright" : ""}>
          ⏱ {timeLeft}/{timeLimit}
        </span>
      </div>

      <div className="rounded-2xl border border-gold-dim/25 bg-[#0d0f16]/70 p-6 text-center">
        <p className="font-display text-lg text-vermillion-bright">{question.prompt}</p>
        {question.mode === "silhouette" ? (
          <div className="mx-auto mt-4 grid h-24 w-20 place-items-end overflow-hidden [filter:brightness(0)_saturate(0)]">
            <PixelNinja
              id={question.answer.id}
              scale={5}
              anim={question.answer.anim}
              name={question.answer.name}
              team={question.answer.team}
              village={question.answer.village}
            />
          </div>
        ) : (
          <p className="mt-3 font-kanji text-2xl text-foreground">“{question.clue}”</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {question.options.map((opt) => {
          const isAnswer = opt.id === question.answer.id;
          const isPicked = opt.id === selectedId;
          let cls = "border-gold-dim/30 hover:border-vermillion-bright";
          if (answered && isAnswer) cls = "border-emerald-400 bg-emerald-400/10";
          else if (answered && isPicked) cls = "border-vermillion bg-vermillion/10";
          return (
            <button
              key={opt.id}
              disabled={answered}
              onClick={() => quiz.answer(opt.id)}
              className={`rounded-lg border px-4 py-3 text-sm text-foreground transition-colors ${cls}`}
            >
              {opt.name}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="text-center">
          <button
            onClick={() => quiz.next()}
            className="rounded-full border-2 border-vermillion-bright/70 px-7 py-2.5 text-sm uppercase tracking-[0.2em] text-foreground hover:bg-vermillion/20"
          >
            {questionIndex + 1 >= total ? "See results" : "Next"}
          </button>
        </div>
      )}
    </div>
  );
}
