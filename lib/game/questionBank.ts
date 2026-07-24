import { PHISHING_EMAILS } from "../content/phishingEmails";
import { URL_QUESTIONS } from "../content/urls";
import { SCENARIO_QUESTIONS } from "../content/scenarios";
import { PASSWORD_QUESTIONS } from "../content/passwordQuestions";
import type { Question } from "./types";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildQuestionSet(): Question[] {
  const groups: Question[][] = [
    shuffle(PHISHING_EMAILS),
    shuffle(URL_QUESTIONS),
    shuffle(SCENARIO_QUESTIONS),
    shuffle(PASSWORD_QUESTIONS),
  ];

  const result: Question[] = [];
  let round = 0;
  let addedAny = true;
  while (addedAny) {
    addedAny = false;
    for (const group of groups) {
      if (group[round]) {
        result.push(group[round]);
        addedAny = true;
      }
    }
    round++;
  }
  return result;
}

export const BASE_SCORE_PER_QUESTION = 10;
export const STREAK_BONUS_STEP = 2;
export const STREAK_BONUS_CAP = 10;
