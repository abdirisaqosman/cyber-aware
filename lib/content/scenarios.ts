import type { ScenarioQuestion } from "../game/types";

export const SCENARIO_QUESTIONS: ScenarioQuestion[] = [
  {
    type: "scenario",
    id: "scenario-phone-it",
    attackName: "Pretexting",
    prompt:
      "Someone calls claiming to be from IT and says they need your password to \"fix an issue with your account.\" What do you do?",
    options: [
      { text: "Give them your password — they said they're from IT", correct: false, feedback: "Legitimate IT staff never need your actual password to fix anything — they have their own admin access." },
      { text: "Hang up and contact IT yourself through a known, official number", correct: true, feedback: "Correct. Never trust an inbound caller's claimed identity — verify independently through a channel you already know is real." },
      { text: "Give them a slightly different fake password to test them", correct: false, feedback: "Engaging at all can reveal useful information and wastes time better spent simply verifying independently." },
    ],
  },
  {
    type: "scenario",
    id: "scenario-usb-parking-lot",
    attackName: "Baiting",
    prompt: "You find a USB drive in the parking lot labeled \"2026 Salaries — Confidential.\" What do you do?",
    options: [
      { text: "Plug it into your work computer to see whose it is", correct: false, feedback: "This is exactly what the attacker wants — a curiosity-baited USB drive is a classic way to install malware." },
      { text: "Turn it in to security/IT without plugging it in anywhere", correct: true, feedback: "Correct. Never plug in an unknown USB device — hand it to IT/security so it can be checked safely." },
      { text: "Take it home to check on your personal computer instead", correct: false, feedback: "This just moves the malware risk to your personal device instead of avoiding it." },
    ],
  },
  {
    type: "scenario",
    id: "scenario-tailgating",
    attackName: "Tailgating",
    prompt:
      "You badge into your building's secure entrance. Someone in scrubs, carrying boxes, asks you to hold the door because they forgot their badge. What do you do?",
    options: [
      { text: "Hold the door — they look legitimate and their hands are full", correct: false, feedback: "Appearance means nothing — uniforms and props are cheap. This is the textbook \"tailgating\" attack." },
      { text: "Politely ask them to badge in themselves or check in at reception/security", correct: true, feedback: "Correct. Every person should authenticate their own access, no matter how convincing or sympathetic the situation looks." },
      { text: "Ignore them and walk away without saying anything", correct: false, feedback: "Better than letting them in, but politely redirecting them to reception is the appropriate, professional response." },
    ],
  },
  {
    type: "scenario",
    id: "scenario-urgent-wire",
    attackName: "Business Email Compromise",
    prompt:
      "You get an email that looks like it's from your CFO, marked urgent, asking you to wire $18,000 to a new vendor account today, before a call this afternoon.",
    options: [
      { text: "Process the wire quickly since it's marked urgent and from the CFO", correct: false, feedback: "Urgency plus an unusual financial request is the signature of business email compromise — the #1 way companies lose money to email fraud." },
      { text: "Verify the request directly with the CFO via phone or in person before doing anything", correct: true, feedback: "Correct. Always verify unusual financial requests through a separate, known-good channel — never just by replying to the email." },
      { text: "Reply to the email asking \"are you sure?\" before proceeding", correct: false, feedback: "If the email account is compromised or spoofed, replying to it just confirms your compliance to the attacker — verify out-of-band instead." },
    ],
  },
  {
    type: "scenario",
    id: "scenario-public-wifi",
    attackName: "Man-in-the-Middle Risk",
    prompt: "You're at a coffee shop and need to check your bank balance. The Wi-Fi list shows \"Coffee_Shop_Free_WiFi\" and \"Coffee_Shop_Free_WiFi_5G\" — both open, no password.",
    options: [
      { text: "Connect to either one and log into your bank as usual", correct: false, feedback: "Open networks with no password are trivial to spoof, and duplicate similarly-named networks is a classic sign one may be a fake access point set up to intercept traffic." },
      { text: "Use your phone's mobile data or a VPN instead of the open Wi-Fi for anything sensitive", correct: true, feedback: "Correct. On untrusted open networks, avoid sensitive logins, or use a VPN / your own mobile hotspot instead." },
      { text: "Connect but avoid typing your password, just look at the balance", correct: false, feedback: "You'd still need to log in to see your balance, and traffic on an untrusted network can be intercepted regardless of what you type." },
    ],
  },
  {
    type: "scenario",
    id: "scenario-shoulder-surf",
    attackName: "Shoulder Surfing",
    prompt: "You're entering your PIN at an ATM and notice someone standing unusually close, watching your hand.",
    options: [
      { text: "Ignore it and continue as normal", correct: false, feedback: "Shoulder surfing is a real and simple way to steal a PIN — it's worth a small defensive action." },
      { text: "Cover the keypad with your other hand while entering your PIN", correct: true, feedback: "Correct. Shielding the keypad is a quick, effective habit against shoulder surfing." },
      { text: "Cancel the transaction and confront the person", correct: false, feedback: "Covering the keypad (or leaving if you're not comfortable) is simpler and lower-risk than a confrontation." },
    ],
  },
];
