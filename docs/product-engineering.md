# Product engineering workflows

Use the technical skill directly when you already know the job. Choose [kstack](../skills/product-engineering/kstack/SKILL.md) when you want help deciding what to do next. It does not need a launcher. The host owns sessions, tools, models and authentication. Skills do not grant permissions or enforce a sandbox.

Choose by question. “Can someone recover a failed save?” belongs to [frontend product review](../skills/dev/frontend/references/product-review.md), even without a diff. “Did fewer people abandon saves after release?” calls for [outcome review](../skills/product-engineering/kstack/references/outcome-review.md). “Is it safe to expand rollout?” belongs to [release readiness](../skills/dev/code-review/references/release-readiness.md). Reuse evidence across those decisions; none authorizes changing production.

| Previous entry | Candidate entry | What changes |
|---|---|---|
| `kriscard-mode` | `kstack` | One routing table instead of a second implementation and review process. |
| `kstack-orchestrator` | `orchestrate` | Assignment policy and host references, not a worker runtime. The separate `orchestrator` CLI skill is not an alias. |
| `kstack-generate-principles` | `propose-principles` | Start from permitted evidence and stop at a proposal. Applying it is separate. |
| `principle-*` | Conditional judgment and existing technical owners | No fourteen extra global names. Existing direct invocations still need migration. |

## What replaces each principle?

The [decision scenarios](scenarios/README.md) preserve source order, negative cases and authority limits. Treat old repository boundaries in the fixtures as facts of those examples, not current installation instructions.

| Prior decision | Where to look now | Cases |
|---|---|---|
| Verify the problem, prioritize outcomes, scope for feedback | [Product judgment](../skills/product-engineering/kstack/references/product-judgment.md) | J1–4, J5–8, J9–12 |
| Invest in design, build the abstraction, describe interfaces first, eliminate avoidable error states | [Design judgment](../skills/product-engineering/kstack/references/design-judgment.md) and `codebase-design` | J13–17, J18–24, J25–29, J30–32 |
| Boundary discipline, change conventions completely | [Delivery judgment](../skills/product-engineering/kstack/references/delivery-judgment.md), design judgment and `refactor` | J33–35, J36–40 |
| One goal per PR, evidence follows the commit, stop on plan drift | `create-pr`, `code-review` and `implement` | J41–43, J44–46, J47–49 |
| Prove real behavior, minimize context | [Verification](../skills/product-engineering/kstack/references/verification.md) and [assignment briefs](../skills/product-engineering/orchestrate/references/assignments.md) | J50–52, J53–55 |

## Try the candidate without replacing an installation

1. Inventory existing commands, active links, explicit skill roots, overrides, launcher and bundled versions, caller names and the source that actually wins discovery. Different revisions are a warning, not proof of a collision. Stop before touching an unmanaged directory, ambiguous source or competing provider. Do not rely on directory presence alone.
2. Offline, run `pnpm run validate` from an already prepared checkout. Review [coordination scenarios](scenarios/coordination.md) against the declared handoffs. A missing dependency is a gap, not permission to install. Neither check proves behavior in a host.
3. With separate authorization, use disposable isolated profiles. Verify skill discovery and direct invocation in fresh Pi and Claude Code sessions. For example, where supported, try `/skill:kstack` in Pi or `/kstack` as a standalone Claude Code skill. Verify the loaded version and a relative reference; check that a user-only skill still waits for the user. Confirm `orchestrate` and `propose-principles` independently. Use normal host login only. If isolation or access is unavailable, record blocked; never copy credentials or replace one host with another.
4. In each profile, prove clean setup, coexistence, repeat update, interrupted replacement, rollback and discovery after restart. Include a duplicate provider, unmanaged target and an intervening operator edit. Compare original behavior as well as paths. Keep existing sessions on their original source. The old package and launcher are not dependencies of these skills.

## Compare before adopting

Use the same synthetic task, tools, authority, model settings and starting state within each host. Compare **A** native + existing Skills without the three candidates, **B** the same baseline plus legacy Kstack, and **C** the same baseline plus these three workflows. Rotate A/B/C, B/C/A, C/A/B across three fresh trials for each journey. Record unsupported combinations and reasons. An unsupported B arm cannot justify retiring that path. Without A and C on both hosts, withhold promotion.

Start with the [scenario guide](scenarios/README.md). Cover small fixes, explicitly approved delivery, review only, conflicting writers, unavailable workers, failed real verification, permission boundaries, nested budget exhaustion, cancellation, changed revisions and rollback. Replay each inherited decision case against its successor. Verify real role identities, changed files, loaded references, observed state and recovery receipts separately from simulations. Use distinct fixtures for concurrent checks. Never ask a subject to grade its own output.

Predeclare the expected benefit. Record missed constraints, unnecessary actions, corrective turns, elapsed time and available token counts. Mark unobserved measurements unknown. Require repeatable improvement on the same measure in at least two of three matched candidate/native trials per host with no required regression or extra mandatory small-fix step. Lost work, unauthorized effects or false verification veto adoption. Investigate mixed or costly results, rerun invalid comparisons and drop redundant optional steps without losing the guardrails. This is a screening test, not evidence of production impact.

## Transition and recovery

Promotion, changing a live installation, retiring a name or package, and archiving a repository each require separate authorization. Retain the existing path if any required proof, repository check or known consumer remains unresolved.

For an authorized migration keep a private record of owned paths, original targets or recoverable copies, previous and proposed content identities and completed steps. Serialize updates. Recheck ownership immediately before each switch. If interrupted, stop changes and reconcile actual state. Undo only completed steps whose current identity still matches the recorded replacement, in reverse order. Preserve unexpected edits for the operator. Reopen the original workflow and confirm unrelated settings, links, sessions and user data are intact.

Retire a path only after documenting its replacement and verifying both hosts, rollback, consumer parity and final-state evidence. Keep historical specifications and provenance. After adoption, track reopened verification claims, routing corrections and small-fix overhead. Restore the previous working path if safeguards regress.
