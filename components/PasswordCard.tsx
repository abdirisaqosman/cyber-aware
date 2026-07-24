"use client";

import { useMemo, useState } from "react";
import { Check, KeyRound, X } from "lucide-react";
import { scorePassword } from "@/lib/game/passwordStrength";
import type { AnsweredRecord, PasswordQuestion } from "@/lib/game/types";

const RATING_COLOR: Record<string, string> = {
  "Very Weak": "bg-danger",
  Weak: "bg-orange-400",
  Fair: "bg-yellow-400",
  Strong: "bg-lime-400",
  "Very Strong": "bg-success",
};

export function PasswordCard({
  question,
  onAnswer,
}: {
  question: PasswordQuestion;
  onAnswer: (record: AnsweredRecord) => void;
}) {
  const [pw, setPw] = useState("");
  const result = useMemo(() => scorePassword(pw), [pw]);

  function submit() {
    const correct = result.score >= question.targetScore;
    const scoreEarned = Math.round((result.score / 100) * 10);
    onAnswer({
      question,
      correct,
      scoreEarned,
      userAnswer: `"${pw}" — scored ${result.score}/100 (${result.rating})`,
      feedback: correct
        ? `Nice — that scores ${result.score}/100, above the ${question.targetScore} target for this round.`
        : `That scores ${result.score}/100, below the ${question.targetScore} target. Length and avoiding common patterns matter more than clever substitutions like "@" for "a".`,
    });
  }

  return (
    <div className="w-full max-w-xl">
      <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
        <KeyRound className="h-4 w-4" /> Build a password
      </p>
      <div className="rounded-lg border border-panel-border bg-panel p-4">
        <p className="mb-4 text-sm text-foreground/90">{question.prompt}</p>

        <input
          type="text"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          placeholder="Type a password..."
          autoComplete="off"
          spellCheck={false}
          className="w-full rounded border border-panel-border bg-background px-3 py-2 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
        />

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-background">
          <div
            className={`h-full transition-all ${RATING_COLOR[result.rating]}`}
            style={{ width: `${result.score}%` }}
          />
        </div>
        <p className="mt-1 text-right text-xs font-bold text-muted">{result.rating} — {result.score}/100</p>

        <ul className="mt-4 space-y-1.5">
          {result.checks.map((check) => (
            <li key={check.label} className="flex items-center gap-2 text-xs">
              {check.met ? <Check className="h-3.5 w-3.5 text-success" /> : <X className="h-3.5 w-3.5 text-muted" />}
              <span className={check.met ? "text-foreground/90" : "text-muted"}>{check.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={submit}
        disabled={pw.length === 0}
        className="mt-4 w-full rounded-lg bg-accent py-3 text-sm font-bold text-[#04121a] transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        SUBMIT PASSWORD
      </button>
    </div>
  );
}
