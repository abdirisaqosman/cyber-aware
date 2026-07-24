"use client";

import { Mail, ShieldAlert, ShieldCheck } from "lucide-react";
import type { AnsweredRecord, PhishingQuestion } from "@/lib/game/types";

export function PhishingCard({
  question,
  onAnswer,
}: {
  question: PhishingQuestion;
  onAnswer: (record: AnsweredRecord) => void;
}) {
  function answer(saysPhishing: boolean) {
    const correct = saysPhishing === question.isPhishing;
    onAnswer({
      question,
      correct,
      scoreEarned: correct ? 10 : 0,
      userAnswer: saysPhishing ? "Phishing" : "Legitimate",
      feedback: question.explanation,
    });
  }

  return (
    <div className="w-full max-w-xl">
      <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
        <Mail className="h-4 w-4" /> Is this email phishing or legitimate?
      </p>
      <div className="rounded-lg border border-panel-border bg-panel">
        <div className="space-y-1 border-b border-panel-border p-4 text-sm">
          <p>
            <span className="text-muted">From: </span>
            <span className="font-semibold">{question.sender}</span>{" "}
            <span className="text-muted">&lt;{question.senderEmail}&gt;</span>
          </p>
          <p>
            <span className="text-muted">Subject: </span>
            <span className="font-semibold">{question.subject}</span>
          </p>
        </div>
        <div className="whitespace-pre-line p-4 text-sm leading-relaxed text-foreground/90">{question.body}</div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          onClick={() => answer(true)}
          className="flex items-center justify-center gap-2 rounded-lg border border-danger/40 bg-danger/10 py-3 text-sm font-bold text-danger transition-colors hover:bg-danger/20"
        >
          <ShieldAlert className="h-4 w-4" /> Phishing
        </button>
        <button
          onClick={() => answer(false)}
          className="flex items-center justify-center gap-2 rounded-lg border border-success/40 bg-success/10 py-3 text-sm font-bold text-success transition-colors hover:bg-success/20"
        >
          <ShieldCheck className="h-4 w-4" /> Legitimate
        </button>
      </div>
    </div>
  );
}
