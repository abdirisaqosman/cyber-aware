export interface PasswordCheck {
  label: string;
  met: boolean;
}

export type PasswordRating = "Very Weak" | "Weak" | "Fair" | "Strong" | "Very Strong";

export interface PasswordScoreResult {
  score: number;
  checks: PasswordCheck[];
  rating: PasswordRating;
}

const COMMON_PASSWORDS = [
  "password",
  "123456",
  "12345678",
  "123456789",
  "qwerty",
  "abc123",
  "letmein",
  "monkey",
  "111111",
  "iloveyou",
  "admin",
  "welcome",
  "password1",
  "123123",
  "dragon",
  "master",
  "login",
  "starwars",
  "sunshine",
  "princess",
];

function hasSequentialRun(pw: string): boolean {
  const s = pw.toLowerCase();
  for (let i = 0; i < s.length - 2; i++) {
    const a = s.charCodeAt(i);
    const b = s.charCodeAt(i + 1);
    const c = s.charCodeAt(i + 2);
    if (b === a + 1 && c === b + 1) return true;
    if (b === a - 1 && c === b - 1) return true;
  }
  return false;
}

export function scorePassword(pw: string): PasswordScoreResult {
  const checks: PasswordCheck[] = [];
  let score = 0;

  if (pw.length === 0) {
    return {
      score: 0,
      checks: [
        { label: "At least 12 characters", met: false },
        { label: "Mix of uppercase & lowercase", met: false },
        { label: "Contains a number", met: false },
        { label: "Contains a symbol", met: false },
        { label: "Not a common/leaked password", met: false },
        { label: "No repeated characters (aaa, 111)", met: false },
        { label: "No sequential patterns (abcd, 1234)", met: false },
      ],
      rating: "Very Weak",
    };
  }

  checks.push({ label: "At least 12 characters", met: pw.length >= 12 });
  score += Math.min(40, pw.length * 2.5);

  const hasLower = /[a-z]/.test(pw);
  const hasUpper = /[A-Z]/.test(pw);
  const hasDigit = /[0-9]/.test(pw);
  const hasSymbol = /[^a-zA-Z0-9]/.test(pw);
  const varietyCount = [hasLower, hasUpper, hasDigit, hasSymbol].filter(Boolean).length;

  checks.push({ label: "Mix of uppercase & lowercase", met: hasLower && hasUpper });
  checks.push({ label: "Contains a number", met: hasDigit });
  checks.push({ label: "Contains a symbol", met: hasSymbol });
  score += varietyCount * 10;

  const lower = pw.toLowerCase();
  const isCommon = COMMON_PASSWORDS.some((common) => lower === common || lower.includes(common));
  checks.push({ label: "Not a common/leaked password", met: !isCommon });
  if (isCommon) score -= 50;

  const hasRepeatRun = /(.)\1{2,}/.test(pw);
  checks.push({ label: "No repeated characters (aaa, 111)", met: !hasRepeatRun });
  if (hasRepeatRun) score -= 15;

  const hasSequential = hasSequentialRun(pw);
  checks.push({ label: "No sequential patterns (abcd, 1234)", met: !hasSequential });
  if (hasSequential) score -= 15;

  score = Math.max(0, Math.min(100, Math.round(score)));

  let rating: PasswordRating;
  if (score < 30) rating = "Very Weak";
  else if (score < 50) rating = "Weak";
  else if (score < 70) rating = "Fair";
  else if (score < 90) rating = "Strong";
  else rating = "Very Strong";

  return { score, checks, rating };
}
