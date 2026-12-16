> **Read this when:** writing or revising the Requirements layer of `spec.md`.

# Requirements stage

Requirements define observable behavior and product boundaries before internal design narrows the solution.

## Write `spec.md`

Use this outline, combining headings for small changes:

```markdown
# Spec: <title>

## Requirements

<Ask for approval of behavior only. Name the user impact, proposed change and any exception.>

### What happens today and why it matters

### What changes and what stays the same

### Scope, non-goals and constraints

### How we'll know it helped

### Observable requirements

#### R1 — <outcome>

### Acceptance criteria

### Open product decisions

### Source context
```

Lead with the strongest observation, not its file path. Show the same user action before and after the change. State what prior agreements still apply and what this proposal replaces. Defer technology choices to design.

Name the outcome to observe after delivery and a guardrail against regressions. These differ from acceptance: a replay test can prove no second charge; monitoring shows whether duplicate charges recur. Identify the signal and any missing baseline. Never invent measurements, targets or evidence.

Put failure cases beside the rule they qualify. For example, distinguish a completed retry, an in-flight duplicate and an interrupted retry. Preserve exact limits, rounding, timing and exceptions; do not compress them into “retries are safe.”

Cite source URLs and repository paths under Source context. Keep assumptions labeled and name their owner or validation path.

Each `R` requirement must:

- describe behavior visible to a user, operator, consumer, or external system;
- identify the relevant actor and conditions;
- be falsifiable without depending on a preferred implementation;
- cover material failure behavior and boundary cases;
- avoid bundling independent outcomes under one identifier.

Acceptance criteria may map to one or more requirement IDs, but every requirement needs at least one observable pass/fail criterion. Non-goals must bound plausible adjacent work, not restate unrelated exclusions.

Apply the domain-routing matrix in `SKILL.md`. For rendered UI or user interaction, invoke `frontend` when available and use its contract questions to expose accessibility, user-state, responsive, input-mode, compatibility, and trust-boundary requirements. Record accepted behavior in this layer; reserve implementation choices for Technical Design.

Completion: every `R` has observable behavior and a falsifiable criterion, scope and non-goals bound the work, constraints are sourced, and no unresolved product decision is hidden inside an assumption.

## Gate the Requirements layer

Run the shared procedure in `approval-stage.md` against the current `spec.md`, asking the reviewer to approve the Requirements layer only. Process every annotation, revise the file, and submit the current version again. In Plannotator, use Plan Diff on each revision.

Proceed only on explicit approval. Keep the approved requirements unchanged while adding Technical Design. Any later material change to behavior, scope, constraints, or acceptance criteria returns here and invalidates downstream approval.

Completion: the current Requirements layer is explicitly approved, all blocking annotations are resolved, and there are no open product decisions.
