---
name: refactor
description: >-
  Behavior-preserving code refactoring. Use when the user asks to simplify
  complex or duplicated code, improve naming, control flow, or module structure,
  extract code, or clean up an implementation without changing functionality.
  Preserve public APIs unless the user explicitly authorizes a change.
---

# Refactor

Make the smallest structural change that makes a specific task easier without
changing observable behavior. Do not mix in bug fixes, dependency changes, public
API changes, or architectural decisions; surface them separately for approval.

## 1. Define the target and contract

Read project guidance, the implementation, callers, and nearby tests. Name the
friction: which rule is hard to change, which path is difficult to follow, or
which name misleads? Compare leaving it alone with the smallest local fix.
If the change would cost more review, migration, or ongoing coordination than it
saves, explain why and recommend no change rather than manufacturing an abstraction.

Record what must stay stable: inputs and outputs, public APIs, errors, side
effects and their order, and any timing or performance guarantees. Resolve
ambiguities with the user or exclude that path from the change.

## 2. Establish a baseline

Run the narrowest checks that exercise the contract **before editing**. Where
coverage is thin, add a characterization test or record a repeatable observation
through the caller's interface. Include the edge or failure case most likely to
break. For example, before flattening a retry loop, check the returned error and
whether a partial failure produces a duplicate write, not the private helper calls.

Record existing failures. If a material behavior cannot be checked, narrow the
edit to what can be verified or pause and explain the gap. Do not treat a typecheck
as proof of runtime equivalence.

## 3. Simplify in small, checkable steps

Follow local conventions and preserve ownership and trust boundaries. Recheck
risky steps before stacking more changes. Keep every edit tied to the target.

- Prefer deleting unnecessary indirection or flattening local flow to adding a
  layer. Before deleting apparently dead code, check supported exports, dynamic
  lookup, registration, generated references, and side effects. No direct imports
  does not prove disuse. Leave uncertain paths intact.
- Extract a shared rule only when it has one owner and reason to change. Similar
  code with independent policies may be cheaper to maintain separately. Use
  `codebase-design` for questions about module responsibility or representation.
- If every proposed name is broad, conditional, or narrates the implementation,
  inspect for mixed responsibilities, an ambiguous representation, or the wrong
  owner. Reshape only when that diagnosis supports a clearer concept within scope.
  Naming difficulty is not an automatic split rule or suffix ban. Respect established
  domain vocabulary, obvious short locals, and generated or external names.

## 4. Verify and report

Repeat the baseline with the same inputs and compare observable results. If they
differ, isolate and correct or undo the offending step; do not rewrite expectations
to bless a behavior change. Run relevant repository checks and inspect the final
diff and affected callers for accidental contract changes.

Report the target, edits, commands and results, and remaining gaps or pre-existing
failures. Demonstrate the improvement by walking the same task before and after:
for example, one policy edit instead of three synchronized edits, without new
caller obligations. Fewer lines alone do not establish a cheaper change.
