"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import type { AnsweredRecord } from "@/lib/game/types";

export function FeedbackPanel({
  record,
  onNext,
  isLast,
}: {
  record: AnsweredRecord;
  onNext: () => void;
  isLast: boolean;
}) {
  const q = record.question;
  const flags = q.type === "phishing" || q.type === "url" ? q.flags : null;

  return (
    <div className="w-full max-w-xl">
      <div
        className={`flex items-center gap-2 rounded-t-lg border border-b-0 px-4 py-3 text-sm font-bold ${
          record.correct ? "border-success/40 bg-success/10 text-success" : "border-danger/40 bg-danger/10 text-danger"
        }`}
      >
        {record.correct ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
        {record.correct ? "Correct" : "Not quite"}
        {record.scoreEarned > 0 && <span className="ml-auto text-xs">+{record.scoreEarned} pts</span>}
      </div>
      <div className="rounded-b-lg border border-panel-border bg-panel p-4 text-sm">
        <p className="text-foreground/90">{record.feedback}</p>
        {flags && (
          <ul className="mt-3 space-y-1 border-t border-panel-border pt-3 text-xs text-muted">
            {flags.map((flag, i) => (
              <li key={i}>• {flag}</li>
            ))}
          </ul>
        )}
      </div>
      <button
        onClick={onNext}
        className="mt-4 w-full rounded-lg bg-accent py-3 text-sm font-bold text-[#04121a] transition-colors hover:opacity-90"
      >
        {isLast ? "SEE RESULTS" : "NEXT →"}
      </button>
    </div>
  );
}
