export interface PhishingQuestion {
  type: "phishing";
  id: string;
  sender: string;
  senderEmail: string;
  subject: string;
  body: string;
  isPhishing: boolean;
  flags: string[];
  explanation: string;
}

export interface UrlQuestion {
  type: "url";
  id: string;
  context: string;
  url: string;
  isSafe: boolean;
  flags: string[];
  explanation: string;
}

export interface ScenarioOption {
  text: string;
  correct: boolean;
  feedback: string;
}

export interface ScenarioQuestion {
  type: "scenario";
  id: string;
  prompt: string;
  attackName: string;
  options: ScenarioOption[];
}

export interface PasswordQuestion {
  type: "password";
  id: string;
  prompt: string;
  targetScore: number;
}

export type Question = PhishingQuestion | UrlQuestion | ScenarioQuestion | PasswordQuestion;

export interface AnsweredRecord {
  question: Question;
  correct: boolean;
  scoreEarned: number;
  userAnswer: string;
  feedback: string;
}

export type GamePhase = "intro" | "question" | "feedback" | "results";
