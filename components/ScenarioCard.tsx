"use client";

import { Users } from "lucide-react";
import type { AnsweredRecord, ScenarioQuestion } from "@/lib/game/types";

export function ScenarioCard({
  question,
  onAnswer,
}: {
  question: ScenarioQuestion;
  onAnswer: (record: AnsweredRecord) => void;
}) {
  function choose(index: number) {
    const option = question.options[index];
    onAnswer({
      question,
      correct: option.correct,
      scoreEarned: option.correct ? 10 : 0,
      userAnswer: option.text,
      feedback: option.feedback,
    });
  }

  return (
    <div className="w-full max-w-xl">
      <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
        <Users className="h-4 w-4" /> What&apos;s the right move?
      </p>
      <div className="rounded-lg border border-panel-border bg-panel p-4">
        <p className="text-sm leading-relaxed text-foreground/90">{question.prompt}</p>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {question.options.map((option, i) => (
          <button
            key={i}
            onClick={() => choose(i)}
            className="rounded-lg border border-panel-border bg-panel px-4 py-3 text-left text-sm transition-colors hover:border-accent/50 hover:bg-accent/5"
          >
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
}
