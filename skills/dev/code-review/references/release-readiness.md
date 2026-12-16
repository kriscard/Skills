> **Read this when:** asked whether a reviewed revision is ready for a release or the next rollout stage.

# Recommend a release decision

Use the existing review packet, not a second review loop. A code verdict is necessary evidence, not a deployment grant. Stay read-only. Do not query live systems, change flags, publish, deploy or roll back without separate authority.

1. **Identify the candidate.** Tie the reviewed revision to the actual build or digest, target environment and applicable configuration, schema and dependency state. Check required approvals and check results against that candidate. If the build changed, do not transfer the verdict.
2. **Trace exposure.** Which users and callers are affected first? Identify the smallest safe stage, its operator and who can halt it. Check compatibility during coexistence, including queued work and older clients. For irreversible writes, require a credible recovery path beyond reverting code.
3. **Define the decision rule.** Use agreed success signals, safety guardrails, comparison cohort or baseline, observation window and stop criteria. Include a user-visible failure. Distinguish proposed checks from actual observations; no traffic or missing telemetry cannot establish success. Do not invent thresholds.
4. **Recommend the next action only.** Name the candidate and stage, then recommend proceed, hold for specific missing proof, or stop and escalate on observed harm. Give the deciding evidence, residual risk, recovery owner and next observation. An initial rollout recommendation does not approve expansion. Report upstream review status separately.

Scale this to the actual release. A small reversible fix may use an existing release checklist; do not invent a canary or operator process. A change that affects persistent data needs evidence that rollback or forward recovery preserves it.
