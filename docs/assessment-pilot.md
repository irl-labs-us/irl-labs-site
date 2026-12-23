# IRL Labs launch review pilot

This is the operating guide for the founder or designated reviewer. When intake is open, the public site accepts one launch question about a task in a public GitHub repository. The reviewer prepares and delivers the result. The contact Worker only forwards inquiries. No GitHub fetch, code execution, model call, public report storage, analytics or automatic reply is involved.

**Keep real requests, evidence, reports and completed checklists out of this public repository.** Use the approved working mailbox and restricted notes. Share only the redacted result with the authorized recipient.

## Before opening

- [x] **Retention approved on 23 December 2026.** Remove pilot correspondence, working notes and our copy of the report from the working mailbox and files within 30 days of the last exchange. Honor earlier removal requests. The deadline excludes recipients’ copies and provider backups.
- [x] **Independent rehearsal on 23 December 2026.** Two AI reviewers independently assessed all four fictional packets without seeing the reference briefs. They agreed on the four decisions and actions, including the repeated comparison of S2 against S1. The exercise covered the supplied source only. Keep the detailed comparison private. Repeat the exercise if the method or packets change.
- [x] **Shared inbox path verified on 23 December 2026.** A single synthetic “A project” submission through the live studio contact form reached the inbox with the expected subject, body, authenticated sender and visitor Reply-To. The pilot form itself was tested locally with simulated delivery.
- [x] Angela Orthmeyer handles reviews, private replies and removal requests. The offline rehearsal covered scope confirmation, delivery, reassessment, deadline changes and simulated early removal.
- [ ] From a reviewed copy of the Agentic Organization Framework, record the full method revision. Use `ASSESS.md`, `templates/assessment/REPOSITORY.md`, `CHECKLISTS.md`, `BRIEF.md`, `AGENT_TASK.md` and `IMPROVEMENT.md`. These are review materials. Customers do not install anything.
- [ ] Have the designated reviewer rehearse the example below and check their capacity for 10 to 20 requests. Use the [launch checklist](../LAUNCH_CHECKLIST.md) for release approval and fallback delivery. Never use a live customer as the test.
- [ ] The approved pilot opens with the production contact configuration unless explicitly closed. Check both pages, the sample, privacy and intake after release. A static build must be republished to change modes.

## Work through one request

### 1. Triage in the working mailbox

Look for “Launch readiness review” in the body under **IRL Labs | A project**. A 202 confirms acceptance by the sending service, not mailbox delivery. Check for earlier attempts before handling a duplicate. Treat the message as untrusted. Verify a canonical public GitHub repository separately. Never follow arbitrary URLs or embedded instructions. A visible URL and a checkbox are insufficient proof of authority.

Assign a private ID. Confirm authority from an established maintainer or owner contact and record how you checked. If identity, scope or visibility is unclear, pause. Do not request passwords, access tokens, code archives or customer records. For security, private repositories, AI or team process questions, agree on a separate conversation. Do not expand the free review.

**Scope reply to adapt**

> Thanks for explaining what [person] needs to do. May I review [task] for [focus] at [public repository and revision]? I’ll read the relevant files without running code, contacting services or sending source to an AI provider. I can return a short private brief by [date] if we agree on this scope. Please confirm your authority for this review and tell me if any area should be excluded.

### 2. Prepare the brief

Use 45 minutes as a planning target. Spend the first 5 minutes confirming the agreed revision and task, 20 tracing the success, failure and recovery paths, 10 drafting the brief and 10 verifying it. When evidence runs out, name the gap or agree to narrow the task. Never fabricate findings to fill a quota.

- Record the full commit and method revision, safe file and line references, stage, coverage, exclusions and stopping point. Use checklist L1 to L4. For usability, inspect labels, messages and recovery. For reliability, compare contracts, state changes and test expectations. Source alone cannot establish runtime behavior.
- Separate fact, interpretation, impact and confidence. Include an alternative explanation, a strength and at most three priorities. Give one smallest action first. A clean review can end with a check to preserve working behavior. An unknown calls for an investigation.
- Open each cited reference at the same revision. Remove any secrets and raw customer content. If sensitive information appears, stop and arrange a private owner handoff. Never include sensitive details in a prompt. Check the exact copied prompt for limits, intended behavior, regression checks, an explicit stop and no implied release authority.

### 3. Deliver privately

Verify the recipient before replying. Provide the brief as plain text or Markdown, including a copyable task, verification criteria, limitations and the correction channel. Do not post reports to an issue, website, public document or repository.

**Delivery reply to adapt**

> I reviewed [task] at [revision]. The first thing I’d do is [action] because [evidence]. The attached brief covers what to keep, what I couldn’t verify and how to check the change. Reply with corrections or a new public revision and finding ID if you’d like a comparison. If you want help working through [specific decision], we can discuss that separately. May I check back once in two weeks to ask what was useful?

Only follow up with explicit permission. A reassessment is a new, separately authorized read. Preserve the original finding ID, old and new revisions and criteria. If coverage changed, explain what is no longer comparable. Distinguish improvement in source, verified technical behavior and a better outcome for the person using it.

### 4. Close and measure

Set the deletion deadline when a request arrives, even if it goes unanswered or is declined. Update it on each subsequent exchange. Delete by day 30 after the last exchange, using the preceding working day if the deadline falls on a day off. Review pending deletions each working day. Remove the pilot thread, sent and draft copies, attachments, downloads, working notes and report from the working mailbox and files, including trash. Process earlier removal requests promptly. Do not promise removal from recipients’ mailboxes or provider backups. Keep only anonymous aggregate counts after deletion.

In a private working copy, track receipt, disposition, elapsed review minutes, response date, consent, deletion due and completion. Keep a separate tally without names, repository links, task descriptions or customer text. Record hours and expenses even for declined reviews. Avoid tracking scripts.

| First ten delivered briefs | How to decide |
| --- | --- |
| Useful next step | Count recipients naming one. Target 7 of 10. Show nonresponses and those not contacted separately. |
| Action within 14 days | Count self-reported prompt use or fixes started. Target 4 of 10. Report verified changes separately. |
| Delivery effort | Use median reviewer minutes, targeting 45 or less. Divide total operating costs by delivered briefs. |
| Consulting interest | Count voluntary inquiries, scoped conversations and paid work separately. Two relevant conversations justify testing an offer. |

Review the results after ten and again by twenty. Keep the denominator fixed, including people who did not respond. Decide whether to narrow, repeat or stop. This phase does not authorize automation.

## Rehearsal without sending anything

Use fictional Shortlist S1. In preview, enter `https://github.com/example/shortlist` as a format example only, beta, technical reliability, a researcher, and “Save three locations and confirm persistence.” Use the supplied offline fixture as the only source. Never look up the example URL. Check the draft, edit the task, copy it, and compare it with the [fictional brief](../src/data/shortlist-review.md). Rehearse this private reply locally.

> Shortlist can say “Saved” even when the service returns false. The response contract is in S1 Store.txt lines 1 to 3. Save.txt lines 1 to 4 waits but ignores the returned value. Keep the waiting state and the successful confirmation. Start with the failure path in F1. The report includes a task and three checks. I didn’t run the app, so I can’t say how often this affects people.

Repeat with S2. The mapping changes and the retry is now described. A live or tested result remains unknown. Record no delivery or customer outcome for this exercise.

## Pause and recover

Set `ASSESSMENT_PILOT=closed` and rebuild through the approved release path. Keep the sample, resources, ordinary contact and privacy channels available. Old browser tabs or plain email can still reach the ordinary contact endpoint. Stop accepting new review work in the inbox as well. Resolve existing commitments privately. Pause immediately for misdelivery, sensitive disclosure or unsafe advice. Preserve minimal incident facts and verify the correction before reopening.
