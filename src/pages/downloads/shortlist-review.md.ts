import { report as r } from "../../data/shortlist-review";

export function GET() {
  const sample = [
    `# ${r.question} ${r.verdict}`,
    r.label,
    r.byline,
    r.lead,
    r.recommendation,
    `## ${r.journey}`,
    r.steps
      .map(([step, detail], i) => `${i + 1}. **${step}** ${detail}`)
      .join("\n"),
    `## ${r.test}`,
    r.scenario,
    ...r.answers.map(([label, answer]) => `**${label}** — ${answer}`),
    r.impact,
    `## ${r.decision}`,
    `### ${r.decisionQuestion}`,
    r.advice,
    "## Fix this first",
    `### F1 · ${r.finding}`,
    r.fix,
    "Suggested message",
    r.suggestion,
    "## How to check the fix",
    r.checks
      .map(([step, detail], i) => `${i + 1}. **${step}** ${detail}`)
      .join("\n"),
    "## What I checked",
    ...r.evidence.map(([source, detail]) => `**${source}** — ${detail}`),
    r.limits,
    "### Try this with your coding agent",
    `> ${r.prompt}`,
    r.recheck,
  ].join("\n\n");
  return new Response(`${sample}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
