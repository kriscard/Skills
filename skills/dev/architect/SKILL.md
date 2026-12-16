---
name: architect
description: >-
  Guide consequential architecture decisions: service and deployment boundaries,
  data flow, rendering, scaling, protocols, persistence, and ADRs. Use when the
  user asks how to structure a system or needs a trade-off across modules, teams,
  operational responsibilities, or a choice that's hard to reverse. For local
  interface design use codebase-design; for behavior-preserving edits use refactor.
---

# Architect

Resolve one consequential decision at a time. Keeping the current system is a
valid recommendation. A design recommendation is not permission to implement it.

## Frame the decision

State the choice, trigger, decision owner, scope, and constraints that could
change the answer. Inspect the repository and existing decision records. Trace
one affected journey through interfaces, data ownership, runtime boundaries,
and operations. Use `codebase-design` for questions about module depth or seams.
Ask only about blocking unknowns; resolve dependent decisions in order.

Separate observations from requirements, forecasts, and assumptions. For scale,
compare representative peaks, latency, saturation, and headroom with the actual
budget. Identify the limiting resource. A growth forecast is a scenario to test,
not a measured bottleneck. A binding deadline or recovery requirement can justify
acting before saturation; account for migration lead time and the cost of waiting.
When evidence is missing, name the measurement that could change the decision.

## Compare options

Start with **no change**, then the simplest intervention within today's boundaries.
Compare other materially viable options on the same workload, constraints, and
failure scenarios. If a hard constraint rules one out, say which. Do not pad the
list. Prefer the existing stack unless a concrete limitation matters; verify
version-sensitive claims against current primary documentation.

- **Outcome:** Which user-visible or operational requirement does each option
  meet or miss? Consider accessibility, consistency, privacy, and security as relevant.
- **Cost:** Separate one-time migration and compatibility work from ongoing
  compute, maintenance, coordination, and on-call work. Who deploys, supports,
  and recovers it? Can the team sustain that responsibility? Name complexity
  removed, added, or transferred to another owner.
- **Reversal:** What can be undone, by whom, and at what cost? Identify the last
  safe rollback point. Redeploying old code may not undo writes, published
  contracts, or external effects. Specify reconciliation or forward repair when needed.

For example, if batch jobs delay requests, compare leaving them alone, capping
concurrency in the existing worker, and isolating workers. Check both request
latency and job deadlines: a cap may only move the delay. Independent scaling
must earn the extra deployment and recovery work.

## Recommendation memo

Recommend one option, or say what prevents a choice. Keep the answer proportional
and use the user's requested format. Cover:

1. **Decision and evidence:** decisive constraints, observations, and assumptions.
2. **Alternatives:** why viable options lose, including the cost of doing nothing.
3. **Strongest objection:** make the best case against the recommendation, the
   cost being accepted, and the evidence that would reverse the choice.
4. **Next step:** smallest useful experiment or migration slice, owner, success
   signal, stop condition, and reversal path. For no change, give a concrete
   trigger to revisit. Do not invent thresholds or owners.

## Durable decisions and handoffs

Stop at the memo by default. Flag an ADR candidate when the choice is costly to
reverse, surprising, externally constrained, sets ownership or integration
boundaries, or rejects a non-obvious alternative. Link an existing record rather
than duplicating it. Write an ADR only for a resolved direction when requested;
keep decision-blocking unknowns open. If the next output is unspecified, ask
whether to stop, record the decision, prepare a design, or hand it off. Confirm
the receiver and next action before preparing a handoff.

## References Routing Table

| Priority | Load when | Reference |
|---|---|---|
| 1 — High | Diagnosing maintainability symptoms or deciding whether to refactor | `references/code-smells.md` |
| 2 — High | Service boundaries, client-specific orchestration, API protocols, or request waterfalls | `references/fullstack-patterns.md` |
| 2 — High | Frontend composition, state ownership, rendering, or delivery strategy | `references/frontend-patterns.md` |
| 2 — High | Persistence, data ownership, consistency, schema evolution, or migration | `references/data-architecture.md` |
| 2 — High | Reliability, security, privacy, observability, capacity, or runtime topology | `references/system-quality.md` |
| 2 — High | Durable decision, design/spec, uncertainty map, or diagram | `references/decision-artifacts.md` |
| 2 — Conditional | Writing a resolved ADR when the repository has no template | `references/adr-template.md` |
| 2 — Conditional | User requests a handoff and names its receiver | `references/agent-handoff.md` |
| 3 — Medium | Object creation, wrapping, adaptation, composition, or subsystem access | `references/patterns-structural.md` |
| 3 — Medium | Events, coordination, interchangeable behavior, explicit state, queues, or traversal | `references/patterns-behavioral.md` |
