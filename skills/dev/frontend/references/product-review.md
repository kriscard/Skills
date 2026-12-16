> **Read this when:** asked to evaluate a delivered user journey against its intended outcome, including recovery.

# Review a user task

Start with the actor, goal, starting state and promised end state. Use the ticket, accepted requirements and existing product constraints. If the goal is uncertain, label the assumption; do not turn a preferred design into a requirement.

Follow one representative journey, not just isolated screens. Use authorized disposable state and the relevant input mode or viewport. Compare with the previous experience when evidence exists. Include the most consequential interruption: for example, retry after a lost response, expired access or a failed save. Check what the person can see, do next and recover, and whether downstream state agrees with the interface.

Separate three conclusions:

- **Acceptance:** which requirement is met, contradicted or still unverified? Name the observation and its boundary. Static inspection cannot certify a working journey.
- **Friction:** where did the task become harder? Give the step, expected behavior, observed behavior and consequence. Distinguish an agent walkthrough from evidence about actual users.
- **Outcome:** what product signal and guardrail would show whether the change helped? Use an existing baseline when available. Do not infer adoption or improved completion from passing tests.

Lead with the most consequential issue and the smallest next check. If no live observation is authorized, report the evidence gap and a reproducible test plan. For a delegated review, return observations to its owner. Do not launch a second review, edit code, collect personal data or add telemetry as part of an audit.
