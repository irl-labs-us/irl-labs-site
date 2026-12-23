// The web report, print view and Markdown download share this fictional case.
export const report = {
  label: "Fictional sample · Shortlist beta",
  byline: "IRL Labs · 23 December 2026 · Snapshot S1",
  question: "Can I trust Shortlist when it says “Saved”?",
  verdict: "Not yet.",
  lead: "You pick three places to visit tomorrow. Shortlist tells you “Saved” even when it hasn’t saved your list.",
  recommendation:
    "I’d hold off on inviting more people to the beta. First, make sure you can try again without picking those places a second time.",
  journey: "Where the save goes wrong",
  steps: [
    ["You tap Save.", "Your three places are on screen."],
    ["Shortlist says “Saving.”", "It waits for an answer."],
    ["The answer comes back.", "This time, the list didn’t save."],
    ["You see “Saved.”", "There’s no sign you need to try again."],
  ],
  test: "Would you close the page?",
  scenario:
    "It’s the end of the day. You’re about to shut your laptop. Here’s what you’d see if the save failed.",
  answers: [
    ["What happened", "The list didn’t save."],
    ["What you see", "“Saved”"],
  ],
  impact:
    "I’d close it. I might only find out I needed to try again tomorrow morning, just as I’m heading out.",
  decision: "Your call",
  decisionQuestion: "How will you know you’re ready?",
  advice:
    "Ask your team to show you a failed save. Can you still see your three places? Try again, then reopen the list together. I’d want to see all three places in one list before inviting anyone else.",
  finding: "A failed save looks successful",
  fix: "Shortlist already waits for an answer. Keep that part. Show “Saved” only when the list really did save. If it didn’t, leave the places on screen and give people a way to try again.",
  suggestion:
    "“We couldn’t save your list. Your choices are still here. Try again.”",
  checks: [
    [
      "Save the list.",
      "In a test copy, save three places. When you see “Saved,” reopen the list. All three should be there.",
    ],
    [
      "Make the save fail.",
      "Pick three places for a new list. Ask your engineer to make this save fail. Look for all three places and a retry button. “Saved” should never appear.",
    ],
    [
      "Try again.",
      "Tap the retry button without reselecting any places. Once it saves, reopen the list. You should find one new list with all three places.",
    ],
  ],
  evidence: [
    [
      "Store.txt, lines 1 to 3",
      "The service returns true when it saves the list and false when it rejects the request without saving.",
    ],
    [
      "Save.txt, lines 1 to 4",
      "Shortlist waits for the answer, ignores its value and announces “Saved” either way.",
    ],
  ],
  limits:
    "I read those two excerpts. I didn’t run Shortlist or check whether it keeps a draft somewhere else. I can tell you the message is misleading. I can’t tell you whether anyone lost a list.",
  prompt:
    "Check finding F1 in Shortlist S1. Read Store.txt lines 1–3 and Save.txt lines 1–4. In an approved local test, try saving three made-up places and have the service return false. Stop if the files work differently or the screen doesn’t say “Saved.” With approval, change only the save handler and its tests. Keep “Saving” while you wait. Show “Saved” only on true. On false, explain what happened, keep the choices and offer a retry. Test a successful save, a failed save and a retry that succeeds. Reopen the list and check for all three places and no duplicates. Show me the changes, test results and anything you couldn’t verify. Stop if you need wider changes. Don’t deploy or use customer data.",
  recheck:
    "Want me to take another look? Send the revised version and mention F1 so I can check the same save again.",
} as const;
