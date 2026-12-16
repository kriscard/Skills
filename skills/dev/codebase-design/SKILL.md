---
name: codebase-design
description: >-
  Design and evaluate module interfaces, depth, seams, adapters, locality, and
  testability. Use when deciding what a module should hide, what callers should
  know, where dependencies should vary, whether an abstraction earns its cost,
  or how to make one subsystem easier to test and modify. Use for split/join
  decisions about pipeline stages, shared knowledge, oversized modules, or
  representation-driven special cases. Also use for deep-module vocabulary.
---

# Codebase Design

A **module** is an interface and the implementation behind it, whether a function,
component, package, or larger slice. A deep module provides useful behavior while
asking little of callers. Aim for **locality**: keep the knowledge needed to make,
understand, and verify a change close to its owner.

When another skill loads this one, apply the analysis inside its workflow and
output format. Route cross-system or hard-to-reverse decisions to `architect`
and authorized behavior-preserving edits to `refactor`.

## Trace the contract

Name the responsibility, desired outcome, dependencies, and real entry points.
Follow representative callers through success and failure. Cite exports, call
sites, tests, or observed behavior. Use the repository's terms for concrete parts.

The **interface** is everything a caller must know, not just the signature:

- operations, data shapes, invariants, and valid ordering;
- configuration, lifecycle, errors, and recovery;
- performance and concurrency constraints;
- repeated setup, policy, or implementation details that callers coordinate.

Separate necessary caller decisions from leaked mechanics. An options object
may shorten a signature without relieving callers of a single decision.

## Test depth and locality

Judge **depth** by the leverage callers get for that interface burden, not by
method count, file size, or the number of layers.

1. **Deletion test:** mentally inline or remove the module. What disappears,
   and what would spread to callers? A forwarder may add only navigation; a thin
   adapter may protect compatibility or isolate a volatile format. This is a
   design comparison, not proof that a symbol is unused or safe to delete.
2. **Change trace:** choose a real change from a defect, request, or history.
   Follow one rule from its authoritative owner through implementations, callers,
   and tests. Which must understand or change it together? Distinguish observed
   edits from a hypothetical walkthrough. If the answer is unclear, name the
   caller or change evidence needed.
3. **Compare:** replay that change with the current design, a simpler alternative
   (including removal), and any proposed split or join. Compare coordinated edits,
   handoffs, tests, and new obligations, including inside the module. Weigh the
   one-time migration against recurring work saved. Keep the current design when
   rearrangement merely shifts complexity or adds indirection.

## Choose owners and boundaries

Group knowledge that must change together under one owner. Look for assumptions
shared outside signatures, such as a wire grammar, ordering rule, or recovery
policy. Preserve independent reasons to change even when code looks identical.
Execution order alone does not justify a split; shared inputs do not justify a join.

For example, if reading and parsing both interpret record delimiters, a new escape
rule may require synchronized edits. One decoder can own the grammar and expose
validated records. Authorization still belongs to the policy owner: a permissions
change should not require editing the decoder. Verify both claims with callers.

A **boundary** separates domains, owners, processes, deployments, or trust levels.
Preserve those divisions and generated or framework-required contracts; sharing
knowledge does not grant authority to merge owners or bypass enforcement.

## Inspect seams and adapters

A **seam** lets behavior vary without editing the caller. An **adapter** fills a
role at that seam. Find where dependencies are constructed, accepted, and chosen.
Compare production and test paths. Place the seam where demonstrated variation
belongs, such as a platform difference, an external dependency that needs a test
double, or an actual second implementation. A mock of an internal helper alone
is not evidence that callers need a new interface.

Prefer the smallest coherent operation that hides repeated knowledge and keeps
necessary caller control. Solve today's cases without baking one caller's workflow
into the interface or adding switches for imagined implementations.

## Check representation-driven special cases

When empty, root, or sentinel checks recur across operations, compare an invariant
that lets the ordinary operation handle them. For example, an empty range can
represent no visible selection if copying and deleting it already preserve the
required behavior. Trace caller obligations removed, not just fewer `if` statements.

Preserve business, authorization, failure, and protocol distinctions. Absence and
an empty value are interchangeable only if the contract says so. Prefer a cheap
local guard to a surprising sentinel or a harder common path. Keep error contracts
with their owner and language-specific state modeling with `typescript`.

## Report and verify

When invoked directly, describe observations before judgments:

1. **Module and callers:** responsibility, dependencies, and evidence of interface burden.
2. **Diagnosis:** depth, leaks, seams, deletion result, and the change trace.
3. **Recommendation:** keep, remove, join, or split; show what each owner and caller
   would know before and after, and why the change cost is justified.
4. **Migration and proof:** preserve behavior and public APIs unless explicitly
   authorized otherwise. Give the compatible sequence, checks through the same
   interface callers use, and a way to verify the change became more local. For
   representation changes include normal, empty/root, and transition cases.
