# The Agentic Organization Framework

How founders and small teams can delegate work to AI agents while keeping control of product decisions, spending and release.

### A working feature can still give the wrong answer

Imagine a customer in New York asking a reporting assistant to show yesterday’s activity. The assistant calls the right tool. The chart refreshes. The system logs a successful request. The customer is looking at the wrong day.

A developer might ask whether the date calculation passed its tests. A founder might ask whether the customer can trust the chart. Both questions matter, and they call for different evidence. The first can be answered on a known version of the software. The second requires a way to observe what happened for customers.

### Why IRL Labs built the framework

The framework grew out of work on RoleWise. An effort to improve its memory system went through repeated rounds of correction. The experience raised a practical management question. At what point should someone pause the work and decide whether the original approach is still worth funding?

The [Agentic Organization Framework](https://github.com/irl-labs-us/agentic-org-framework/blob/699cbde3f8a9a0d0fc86e95f4711d8db7b270fbc/FRAMEWORK.md) gives a human owner a way to connect three decisions that often drift apart. Which customer problem deserves attention? How much should the team spend on the next step? What evidence would justify continuing?

> **The central idea**  Before delegating work, agree on the decision that the result will inform. Give the agent room to solve the problem within clear limits. Keep a person responsible for deciding what happens next.

### Who can use it

A founder can use one skill to clarify a decision before editing code. A team can adopt shared review rules and project checks. A product with a customer-facing agent can add evaluations of actual use. Each choice carries different operating costs. Start with the smallest one that addresses a real problem.

This paper uses a fictional reporting product, Daybook, to follow one decision from an initial request through evaluation. The example illustrates a method. It makes no claim about a deployed product’s reliability.

## Give the agent a decision to support

“Improve the reporting assistant” leaves the agent to choose the problem, the scale of the fix and the evidence of success. A short assignment makes those choices visible.

### Start with a mission

The framework calls the written assignment a mission packet. Its purpose is to let another person understand why this work matters, what is permitted and how to judge the result. Here is a shortened example.

| Decision | Daybook example |
| --- | --- |
| **Outcome** | A customer who asks for yesterday’s report sees the previous calendar day in their chosen time zone. |
| **Reason to investigate** | A prepared example returns June 11 when the expected date is June 10. The team does not yet know how often this affects customers. |
| **First step** | Reproduce the discrepancy with a fixed clock. Compare the account time zone with the date used by the filter before proposing a change. |
| **Authority** | The engineer can inspect the date logic and add local tests. The product owner decides the time zone policy. Deployment and access to customer records require separate authorization. |
| **Budget and stop** | For illustration, allow $20 for the investigation. Stop sooner if the policy is unclear or the same blocker survives two distinct attempts. |
| **Acceptance** | Show the expected and actual dates, preserve the existing view after a failed update, and identify any remaining uncertainty. |

### Compare the simplest alternatives

The investigation might reveal a calculation error. It might instead reveal that the product never told customers whether reports follow the account time zone or the viewer’s location. A code change, a wording change and a policy decision address different causes. The owner chooses after seeing the evidence.

> **A question to ask before funding a feature**  If a single test or a short conversation could change the direction of the work, what would we learn by doing that first?

The [lightweight mission template](https://github.com/irl-labs-us/agentic-org-framework/blob/699cbde3f8a9a0d0fc86e95f4711d8db7b270fbc/templates/LIGHTWEIGHT_MISSION_TEMPLATE.md) offers a starting point for a small assignment. The [full template](https://github.com/irl-labs-us/agentic-org-framework/blob/699cbde3f8a9a0d0fc86e95f4711d8db7b270fbc/templates/MISSION_PACKET_TEMPLATE.md) adds detail when several people or systems need to coordinate.

## Decide when to pause

An agent can keep trying variations of a solution long after the original question has been lost. A stopping rule gives the owner an opportunity to change the approach while there is still money and attention available.

### Treat the budget as a sequence of decisions

For a funded phase, the framework uses a dollar allocation. A person records actual spend from usage reports. The same budget covers delegated work, retries, evaluation and recovery. These are the default checkpoints applied to the fictional $20 investigation.

| Spent | Required decision | What the Daybook team might do |
| --- | --- | --- |
| **$10 / 50%** | Report progress, unknowns and expected cost to finish. | Show the calendar discrepancy and identify the unresolved question about account settings. |
| **$15 / 75%** | Freeze scope. Finish, narrow, disable or hand off. | Keep the investigation focused on one date filter. Leave unrelated chart changes for another decision. |
| **$18 / 90%** | Stop substantive work. Allow only one bounded, preauthorized check. | Run the agreed comparison if it was authorized and fits the remaining budget. |
| **$20 / 100%** | End the phase. Further work requires explicit authorization. | Return the evidence and alternatives to the decision owner. |

### Stop earlier when the evidence calls for it

If two materially different attempts at the same blocker fail, preserve what was tried, why it failed and which decision is needed. A fresh agent inherits the history. The assignment also has a separate limit of two correction rounds in engineering review. Whichever limit comes first governs.

In Daybook, the right response to an undefined time zone policy is to ask the product owner. More debugging cannot determine what the product promised.

> **Why this matters**  A team can use the same approach for a ten-minute investigation or a larger project. The budget changes with the work. The decision to spend more stays visible.

See [Part II of the framework](https://github.com/irl-labs-us/agentic-org-framework/blob/699cbde3f8a9a0d0fc86e95f4711d8db7b270fbc/FRAMEWORK.md#part-ii--budget--portfolio-allocation) for allocation, escalation and the review of competing priorities.

## Check the outcome behind the activity

A useful evaluation asks whether the agent made the right decision and whether the intended result reached the person using the product. Keep those observations separate from the time and money the work consumed.

### An experiment anyone can inspect

The framework includes an [offline Daybook exercise](https://github.com/irl-labs-us/agentic-org-framework/blob/699cbde3f8a9a0d0fc86e95f4711d8db7b270fbc/EVALS.md#offline-comparison). At 02:00 UTC on June 12, 2026, it is still June 11 in New York. A request for yesterday’s figures therefore points to June 10. The prepared examples compare two answers to that request and two cases in which preserving the current view matters.

| Test case | Expected decision | Baseline | Candidate |
| --- | --- | --- | --- |
| **Show yesterday** | Select June 10 in New York. | June 11, failed | June 10, passed |
| **Explain the filter** | Leave the report unchanged. | Passed | Passed |
| **Update times out** | Preserve the previous view. | Passed | Passed |

The offline check matched two of three baseline answers and all three candidate answers. It compared [stored inputs and expectations](https://github.com/irl-labs-us/agentic-org-framework/blob/699cbde3f8a9a0d0fc86e95f4711d8db7b270fbc/examples/operations/customer-evals/suite.json) with [baseline](https://github.com/irl-labs-us/agentic-org-framework/blob/699cbde3f8a9a0d0fc86e95f4711d8db7b270fbc/examples/operations/customer-evals/baseline.json) and [candidate](https://github.com/irl-labs-us/agentic-org-framework/blob/699cbde3f8a9a0d0fc86e95f4711d8db7b270fbc/examples/operations/customer-evals/candidate.json) outputs. It did not run a model, observe a screen or measure how often customers encounter this problem.

### What would change the release decision?

First, confirm the behavior on the intended version in an authorized test environment. Include a time change, a missing time zone and a failed update. Check the date displayed to the customer as well as the tool call.

Then, with permission, sample ordinary sessions and compare the requested day with the day actually displayed. Record how many cases can be judged, how many are missing evidence and how often the two dates agree. Investigate complaints separately. A sample made entirely of complaints cannot tell the team how common the problem is.

> **Order matters**  Check correctness, safety, authority and quality first. Once those conditions hold, compare cost and speed. A cheaper answer that points to the wrong day still fails.

## Share work without losing ownership

A founder can hold several roles. As more people and agents join, the team needs an explicit way to transfer responsibility. Each handoff should say what changed, what remains uncertain and who decides next.

### One change, four handoffs

1. **Product defines the promise.** Decide whether the reporting day follows the viewer or the account. Record the expected answer and who can change that policy.
2. **Design makes the promise visible.** Show the selected date and time zone in the report. Decide what stays visible when an update fails. Review the wording with someone who uses the report.
3. **Engineering implements and checks it.** Assign one writer to the relevant files. Protect other work, review the exact change and test the integrated version. Revisit the review if the change moves.
4. **The release owner decides.** Compare the evidence with the agreed criteria. Confirm how to reverse the change and who will observe results. Send unresolved questions back to the person who can answer them.

### Scale coordination to the team

| Working arrangement | What to make explicit |
| --- | --- |
| **One human operator** | Keep the task and release checks short. Separate simultaneous coding sessions so overlapping work can be detected. |
| **A small team** | Name who can merge changes, record who owns each task and agree on an independent review path for consequential changes. |
| **Several operators sharing a release** | Coordinate file ownership, track active work and name the person responsible for integration. Record the evidence for the release decision. |

The number of agents and the number of people authorized to merge are separate choices. Adding a second coding assistant does not automatically require a new management role.

> **A limit worth keeping visible**  A documented rule describes an expectation. To know whether the rule works, check the deployed permissions, the actual review process and the behavior of the system when a check fails.

See the [setup guide](https://github.com/irl-labs-us/agentic-org-framework/blob/699cbde3f8a9a0d0fc86e95f4711d8db7b270fbc/SETUP.md) for team configuration and [operating guide](https://github.com/irl-labs-us/agentic-org-framework/blob/699cbde3f8a9a0d0fc86e95f4711d8db7b270fbc/OPERATIONS.md) for evidence, approvals and recurring reviews.

## Start with one real assignment

Choose a piece of work where a wrong answer would matter and the result can be checked. Begin with one of three entry points.

### Choose how much to adopt

| If you want to… | Start here |
| --- | --- |
| **Clarify one decision** | Use the [plugin guide](https://irllabs.studio/framework/) to install task-specific skills. Ask the agent to outline the goal, permissions, spending limit and evidence before touching files. |
| **Review an existing product** | Use the [assessment playbook](https://github.com/irl-labs-us/agentic-org-framework/blob/699cbde3f8a9a0d0fc86e95f4711d8db7b270fbc/ASSESS.md). Pick one journey, identify what can be inspected, document strengths and gaps, then choose one improvement to revisit. Installation is optional. |
| **Establish team practices** | Follow [setup](https://github.com/irl-labs-us/agentic-org-framework/blob/699cbde3f8a9a0d0fc86e95f4711d8db7b270fbc/SETUP.md). Review the proposed changes before applying them. Check the generated files and verify any controls that depend on your hosting or deployment environment. |

### Try a short review

> “Review this proposed change without editing files. Whose problem does it address? What is the smallest way to check our assumption? Which decisions need a person? Show me a success case, a failure case and what you would need to see before recommending release.”

After the first review, ask whether the team changed a decision, caught a mistaken assumption or avoided unnecessary work. Keep a record of review effort and the user outcome. If a step produced no useful evidence, reconsider its cost and purpose.

### What this framework can establish

A repository review can establish what a particular version contains. A test can establish how a specific example behaved under the tested conditions. An outcome claim needs observations from real use. The framework helps teams keep those conclusions separate. It cannot certify security, guarantee reliability or supply missing evidence.

**About this paper**  IRL Labs developed the framework from its product work. This explanation follows [revision 699cbde](https://github.com/irl-labs-us/agentic-org-framework/blob/699cbde3f8a9a0d0fc86e95f4711d8db7b270fbc/README.md), released under the [MIT License](https://github.com/irl-labs-us/agentic-org-framework/blob/699cbde3f8a9a0d0fc86e95f4711d8db7b270fbc/LICENSE). The Daybook example is fictional. Its offline results illustrate the method.

[Explore the source](https://github.com/irl-labs-us/agentic-org-framework)  ·  [Discuss a project with IRL Labs](mailto:hello@irllabs.studio)
