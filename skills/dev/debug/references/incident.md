> **Read this when:** a live service may be harming users, or the user requests an engineering incident retrospective.

# Separate recovery from explanation

For an active incident, follow the established incident process before deep debugging. Do not delay escalation to reproduce the problem. A report is not authority to access production, run a probe, disable controls or change state.

1. State observed user harm, affected scope, onset and last known good state. Distinguish reports from observations. Include a time zone and an evidence source where known. Use only authorized, redacted evidence.
2. Identify the incident lead, operational owner and communications channel from the runbook. If unknown, flag the need to escalate to the service owner. Draft updates only; do not contact people or publish unless authorized. Keep one sequence of decisions and actions.
3. Present the smallest reversible mitigation supported by the evidence. Include risks of acting and waiting, what would stop the action and how to undo it. Check data compatibility before suggesting a rollback. Only an authorized operator may act within the runbook. Coordinate changes so responders do not work at cross purposes.
4. Verify recovery at the affected user boundary and check secondary harm such as backlogs, lost writes or duplicate charges over the agreed interval. Mark missing coverage. Recovery does not prove the cause. Resume causal debugging with safe fixtures after containment.

For **retrospectives**, return a short draft unless a write is explicitly requested and permitted. Capture impact and recovery, a sourced timeline, contributing conditions, the evidence for and against the cause, and which detection or recovery checks failed. Separate confirmed facts from remaining hypotheses. Avoid blame. For each high-value follow-up, name a prevention, detection or recovery check, how to verify it, and its agreed owner and review date (or mark unassigned). No automatic ticket creation, publication or repair.
