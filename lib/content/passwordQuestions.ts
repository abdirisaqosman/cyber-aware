import type { PasswordQuestion } from "../game/types";

export const PASSWORD_QUESTIONS: PasswordQuestion[] = [
  {
    type: "password",
    id: "pw-new-email",
    prompt: "Create a strong password for a new email account.",
    targetScore: 70,
  },
  {
    type: "password",
    id: "pw-memorable",
    prompt: "Create a password that's still easy for you to remember, but hard to crack. Try a passphrase.",
    targetScore: 80,
  },
];
