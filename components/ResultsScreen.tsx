"use client";

import { Award, RotateCcw, XCircle } from "lucide-react";
import type { AnsweredRecord, Question } from "@/lib/game/types";

function gradeFor(accuracy: number): { label: string; color: string } {
  if (accuracy >= 90) return { label: "S", color: "text-accent" };
  if (accuracy >= 75) return { label: "A", color: "text-success" };
  if (accuracy >= 60) return { label: "B", color: "text-lime-400" };
  if (accuracy >= 40) return { label: "C", color: "text-yellow-400" };
  return { label: "D", color: "text-danger" };
}

function questionSummary(question: Question): string {
  switch (question.type) {
    case "phishing":
      return question.subject;
    case "url":
      return question.url;
    case "scenario":
      return question.attackName;
    case "password":
      return "Password challenge";
  }
}

export function ResultsScreen({
  records,
  totalScore,
  onRestart,
}: {
  records: AnsweredRecord[];
  totalScore: number;
  onRestart: () => void;
}) {
  const correctCount = records.filter((r) => r.correct).length;
  const accuracy = records.length > 0 ? Math.round((correctCount / records.length) * 100) : 0;
  const grade = gradeFor(accuracy);
  const missed = records.filter((r) => !r.correct);

  return (
    <div className="w-full max-w-xl text-center">
      <Award className={`mx-auto h-12 w-12 ${grade.color}`} />
      <p className={`mt-2 text-5xl font-bold ${grade.color}`}>{grade.label}</p>
      <p className="mt-2 text-sm text-muted">
        {correctCount}/{records.length} correct — {accuracy}% accuracy
      </p>
      <p className="mt-1 text-2xl font-bold text-accent">{totalScore} pts</p>

      {missed.length > 0 && (
        <div className="mt-8 text-left">
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted">Review missed questions</h3>
          <div className="space-y-3">
            {missed.map((r, i) => (
              <div key={i} className="rounded-lg border border-danger/30 bg-panel p-3 text-sm">
                <p className="flex items-center gap-2 font-semibold text-danger">
                  <XCircle className="h-4 w-4 shrink-0" /> {questionSummary(r.question)}
                </p>
                <p className="mt-1 text-xs text-muted">{r.feedback}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={onRestart}
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-bold text-[#04121a] transition-colors hover:opacity-90"
      >
        <RotateCcw className="h-4 w-4" /> PLAY AGAIN
      </button>
    </div>
  );
}
