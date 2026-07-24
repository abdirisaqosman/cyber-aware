# Cyber Aware

A browser-based security-awareness trainer. No lecture, no quiz-bank of trivia — you practice the actual skill: spot the phishing email, catch the lookalike URL, pick the right move in a social-engineering scenario, build a password that would actually hold up.

## Play

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What it covers

- **Phishing emails** — 10 realistic examples (6 phishing, 4 legitimate), each with the specific red flags that give it away.
- **Lookalike URLs** — 10 examples covering subdomain tricks, character substitution, raw IPs, and shortened links.
- **Social-engineering scenarios** — 6 real-world situations (pretexting, baiting, tailgating, business email compromise, public Wi-Fi, shoulder surfing) with multiple-choice responses and explanations.
- **Password builder** — type a password and get a live strength score (length, character variety, common-password and pattern detection) against a target score.

Questions are drawn from all four categories and interleaved, then shuffled per playthrough. Every answer — right or wrong — shows an explanation before moving on, and the results screen reviews everything you missed.

## Structure

- `lib/content/` — the question banks (phishing emails, URLs, scenarios, password prompts)
- `lib/game/types.ts` — question type definitions
- `lib/game/questionBank.ts` — shuffles and interleaves the content into one run
- `lib/game/passwordStrength.ts` — the password scoring heuristic
- `components/` — one card component per question type, plus the feedback panel and results screen
- `app/page.tsx` — the game loop (intro → question → feedback → results)

Nothing is sent anywhere — it's a static client-side app, no backend, no accounts.
