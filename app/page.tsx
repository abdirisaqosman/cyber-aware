"use client";

import { useState } from "react";
import { ShieldQuestion, Zap } from "lucide-react";
import { PhishingCard } from "@/components/PhishingCard";
import { UrlCard } from "@/components/UrlCard";
import { ScenarioCard } from "@/components/ScenarioCard";
import { PasswordCard } from "@/components/PasswordCard";
import { FeedbackPanel } from "@/components/FeedbackPanel";
import { ResultsScreen } from "@/components/ResultsScreen";
import { buildQuestionSet, STREAK_BONUS_CAP, STREAK_BONUS_STEP } from "@/lib/game/questionBank";
import type { AnsweredRecord, GamePhase, Question } from "@/lib/game/types";

export default function Home() {
  const [phase, setPhase] = useState<GamePhase>("intro");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [records, setRecords] = useState<AnsweredRecord[]>([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lastRecord, setLastRecord] = useState<AnsweredRecord | null>(null);

  function startGame() {
    setQuestions(buildQuestionSet());
    setIndex(0);
    setRecords([]);
    setScore(0);
    setStreak(0);
    setLastRecord(null);
    setPhase("question");
  }

  function handleAnswer(record: AnsweredRecord) {
    let finalRecord = record;
    let newStreak = streak;

    if (record.correct) {
      newStreak = streak + 1;
      const bonus = Math.min(STREAK_BONUS_CAP, (newStreak - 1) * STREAK_BONUS_STEP);
      if (bonus > 0) finalRecord = { ...record, scoreEarned: record.scoreEarned + bonus };
    } else {
      newStreak = 0;
    }

    setStreak(newStreak);
    setScore((s) => s + finalRecord.scoreEarned);
    setRecords((r) => [...r, finalRecord]);
    setLastRecord(finalRecord);
    setPhase("feedback");
  }

  function handleNext() {
    const nextIndex = index + 1;
    if (nextIndex >= questions.length) {
      setPhase("results");
    } else {
      setIndex(nextIndex);
      setPhase("question");
    }
  }

  const current = questions[index];
  const isLast = index >= questions.length - 1;

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center gap-6 px-4 py-10">
      <header className="w-full text-center">
        <h1 className="flex items-center justify-center gap-2 text-2xl font-bold tracking-tight text-accent">
          <ShieldQuestion className="h-6 w-6" /> CYBER_AWARE
        </h1>
        <p className="mt-1 text-xs text-muted">Practice spotting real-world cyber threats.</p>
      </header>

      {phase !== "intro" && phase !== "results" && (
        <div className="flex w-full max-w-xl items-center justify-between text-xs">
          <span className="text-muted">
            Question {index + 1} / {questions.length}
          </span>
          <span className="flex items-center gap-3">
            {streak > 1 && (
              <span className="flex items-center gap-1 font-bold text-yellow-400">
                <Zap className="h-3.5 w-3.5" /> {streak}x streak
              </span>
            )}
            <span className="font-bold text-accent">{score} pts</span>
          </span>
        </div>
      )}

      {phase === "intro" && (
        <div className="flex w-full max-w-xl flex-col items-center gap-6 rounded-lg border border-panel-border bg-panel p-8 text-center">
          <p className="text-sm leading-relaxed text-foreground/90">
            You&apos;ll face real-looking phishing emails, lookalike URLs, social-engineering scenarios, and a
            password-strength challenge. Answer each one, get an explanation either way, and see how you score.
          </p>
          <p className="text-xs text-muted">No account, no data leaves your browser — just practice.</p>
          <button
            onClick={startGame}
            className="rounded-lg bg-accent px-8 py-3 text-sm font-bold text-[#04121a] transition-colors hover:opacity-90"
          >
            START TRAINING
          </button>
        </div>
      )}

      {phase === "question" && current && (
        <QuestionCard question={current} onAnswer={handleAnswer} />
      )}

      {phase === "feedback" && lastRecord && (
        <FeedbackPanel record={lastRecord} onNext={handleNext} isLast={isLast} />
      )}

      {phase === "results" && <ResultsScreen records={records} totalScore={score} onRestart={startGame} />}
    </main>
  );
}

function QuestionCard({ question, onAnswer }: { question: Question; onAnswer: (record: AnsweredRecord) => void }) {
  switch (question.type) {
    case "phishing":
      return <PhishingCard question={question} onAnswer={onAnswer} />;
    case "url":
      return <UrlCard question={question} onAnswer={onAnswer} />;
    case "scenario":
      return <ScenarioCard question={question} onAnswer={onAnswer} />;
    case "password":
      return <PasswordCard question={question} onAnswer={onAnswer} />;
  }
}
