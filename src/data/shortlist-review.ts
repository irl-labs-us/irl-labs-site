// The web report, print view and Markdown download share this fictional case.
export const report = {
  label: "Fictional sample · Shortlist beta",
  byline: "IRL Labs · 23 December 2026 · Snapshot S1",
  question: "Can I trust Shortlist when it says “Saved”?",
  verdict: "Not yet.",
  lead: "Shortlist gets the first part right. It tells you it’s saving your list and waits for an answer. Then it says “Saved” no matter which answer comes back.",
  recommendation:
    "I’d fix that before asking anyone to rely on Shortlist for a visit.",
  journey: "Where the save goes wrong",
  steps: [
    ["You pick three places.", "You want to visit them tomorrow."],
    ["You tap Save.", "Shortlist says “Saving” while it waits."],
    ["The service answers.", "It tells Shortlist whether it saved the list."],
    ["Shortlist says “Saved.”", "Even when nothing was saved."],
  ],
  test: "The test that matters most",
  scenario:
    "Imagine you’re a researcher planning tomorrow’s visits. You’ve picked three locations and tapped Save. This time, the service turns down the request.",
  answers: [
    ["What happened", "The list didn’t save."],
    ["What you see", "“Saved”"],
  ],
  impact:
    "Would you close the page? I would. And I might not find out I needed to try again until I was out the door.",
  decision: "Your call",
  decisionQuestion: "Should you invite more people into the beta?",
  advice:
    "I’d wait until your team can show you a failed save and a successful retry with the same three places. Ask them to open the list again so you can see what actually stuck.",
  finding: "A failed save looks successful",
  fix: "Ask your engineer to keep “Saving” on screen until the reply arrives. Show “Saved” only if the answer is yes. Otherwise, keep all three places in view and offer a retry.",
  suggestion:
    "“We couldn’t save your list. Your three places are still here. Try again.”",
  checks: [
    [
      "Save the list.",
      "In a test copy, save three places. When you see “Saved,” reopen the list. All three should be there.",
    ],
    [
      "Make the save fail.",
      "Start a fresh list and have your engineer reject the save. Look for all three places and a retry button. “Saved” should never appear.",
    ],
    [
      "Try again.",
      "Let the retry succeed. Check that it created just one copy of the new list with all three places.",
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
    "The mismatch is clear in these two excerpts. I didn’t run Shortlist. There might be a draft elsewhere, so I can’t say whether anyone lost a list.",
  prompt:
    "Check finding F1 in Shortlist S1 against Store.txt lines 1–3 and Save.txt lines 1–4. In an approved local test, return false for three fictional places. Stop if the contract differs or “Saved” doesn’t appear. With approval, edit only the save handler and its tests. Keep the waiting message. Show “Saved” only on true. On false, retain all three locations, explain the failure and offer retry. Test success, rejection and a successful retry. Read back the saved list and check for duplicates. Report the diff, results and anything unverified. Stop if broader changes are needed. Don’t deploy or use customer data.",
  recheck:
    "Want me to take another look? Send the revised version and mention F1 so I can check the same save again.",
} as const;
