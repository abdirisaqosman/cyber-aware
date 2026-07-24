"use client";

import { Link2, ShieldAlert, ShieldCheck } from "lucide-react";
import type { AnsweredRecord, UrlQuestion } from "@/lib/game/types";

export function UrlCard({ question, onAnswer }: { question: UrlQuestion; onAnswer: (record: AnsweredRecord) => void }) {
  function answer(saysSafe: boolean) {
    const correct = saysSafe === question.isSafe;
    onAnswer({
      question,
      correct,
      scoreEarned: correct ? 10 : 0,
      userAnswer: saysSafe ? "Safe" : "Unsafe",
      feedback: question.explanation,
    });
  }

  return (
    <div className="w-full max-w-xl">
      <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
        <Link2 className="h-4 w-4" /> Is this link safe to click?
      </p>
      <div className="rounded-lg border border-panel-border bg-panel p-4">
        <p className="mb-3 text-sm text-muted">{question.context}</p>
        <p className="break-all rounded border border-panel-border bg-background px-3 py-2 font-mono text-sm text-accent">{question.url}</p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          onClick={() => answer(false)}
          className="flex items-center justify-center gap-2 rounded-lg border border-danger/40 bg-danger/10 py-3 text-sm font-bold text-danger transition-colors hover:bg-danger/20"
        >
          <ShieldAlert className="h-4 w-4" /> Unsafe
        </button>
        <button
          onClick={() => answer(true)}
          className="flex items-center justify-center gap-2 rounded-lg border border-success/40 bg-success/10 py-3 text-sm font-bold text-success transition-colors hover:bg-success/20"
        >
          <ShieldCheck className="h-4 w-4" /> Safe
        </button>
      </div>
    </div>
  );
}
