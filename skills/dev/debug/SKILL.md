---
name: debug
description: >-
  Debug errors, test failures, incorrect output, browser failures, intermittent bugs,
  and performance regressions through a tight red/green diagnosis loop. Use when
  behavior is broken, failing, flaky, slow, or unexplained, and for production
  incident triage or an engineering incident retrospective.
---

# Debug

Establish impact, then build the smallest safe feedback loop that can distinguish
fixed from unfixed. Separate containment, diagnosis, and proof of repair.

| Priority | Load when | Reference |
|---|---|---|
| 1 | Active service impact or an incident retrospective | [Incident response](references/incident.md) |

For a retrospective alone, return the draft and stop. In a diagnosis-only request or
a supporting role, use only permitted observations. Return the cause, evidence and
next discriminating check to the caller before any edit, instrumentation or repair.
Tests and fixes below require their own scope; do not restart the calling workflow.

## 1. Establish the symptom safely

Record the triggering input, environment, expected behavior, and exact observable
failure: error, wrong output, UI state, failed request, or measured latency.

For production reports, establish who is affected, severity, onset and time zone,
last known good, and what still works. Compare affected and healthy cohorts by
build, region, configuration, or input using authorized evidence. During active
harm, prioritize the incident owner's containment procedure; propose escalation
rather than contacting people without permission.
Preserve a narrow before/after timeline if safe. Recovery after a restart or
rollback is evidence of mitigation, not proof of cause.

Use sanitized captures or disposable reproductions by default. Get explicit scope
before live access, instrumentation, or intervention; never replay writes or
stress a shared system as a local experiment. Keep credentials in the environment.
Before displaying or saving evidence, replace credentials, cookies, authorization
headers, tokens, and personal data with `<REDACTED>`. Record variable names and
presence, not values.

## 2. Build a tight red loop

Create one command or action sequence that fails on the exact symptom, not a nearby
error. Prefer an existing failing test, focused test, HTTP or CLI script, browser
flow, or sanitized input replay. Make it cheap and unattended where possible.
Run it and show the invocation and redacted failure signal.

For browser-visible bugs, use `agent-browser` only if installed, model-invocable
and authorized on a safe target. Otherwise use supplied observations or report
the missing proof. Capture only
relevant DOM state, console errors, network evidence, screenshots, traces, or video.
Keep authentication human-controlled or in its auth vault. Use a structured human
step for irreducible actions such as 2FA, biometrics, or physical-device interaction.

For intermittent failures, pin the build, seed, order, concurrency, timing, and
state reset as applicable. Set a bounded trial count or observation window. Record
failures/attempts by signature, including first attempts before retries. In isolation,
vary one condition to amplify the failure; keep that rate separate from the original.

If reproduction is unsafe or unavailable, use existing good/bad traces to test
predictions read-only. State what they cannot prove. If no safe discriminator
remains, stop, list attempts, and request the smallest missing evidence or permission.
Do not claim a red run or a verified fix from inference.

## 3. Reproduce and minimize

Shrink inputs, steps, config, data, and dependencies one at a time. Keep a cut only
if the same failure signature survives under comparable conditions. Preserve a
nearby working case as a control. For trace-only diagnosis, align equivalent requests
and find the first divergent state, not just the last exception.

## 4. Rank falsifiable hypotheses

Compare plausible competing causes, including environment or harness failures when
relevant. For each, record supporting and conflicting evidence, a prediction, and
the cheapest experiment whose outcomes would distinguish it from its rivals. Rank
by explanatory power and test cost. Don't invent alternatives to meet a quota.

For example, a timeout could be queue delay or slow work. Compare enqueue, start,
and finish times for matched requests: a long wait before start points to the queue;
normal wait but long execution points inside the worker. Missing timestamps are a
gap, not evidence for either explanation.

## 5. Run one-variable experiments

Change one variable at a time. Use focused logging, a debugger, input substitution,
dependency isolation, or history comparison only when it tests a prediction. Record
the command, result, and which hypotheses gained or lost support. Re-rank before
the next probe.

If two fixes based on the same premise fail the same check, pause before trying a third.
Name the shared assumption. Choose one observation that distinguishes a product defect
from a stale expectation, broken fixture or environment mismatch. For example, an
immediate assertion failure after two timeout increases calls for comparing the actual
event with the agreed contract, not another delay. Preserve the failing result; do not
weaken the check merely to pass.

For an interrupted write, trace the operation ID to durable state and downstream effects.
No response does not mean no effect. Never retry a consequential action as a probe without
both authority and evidence that replay is safe.

Use `git bisect` only with a known-good revision and a reliable red/green verdict;
restore the original repository state with `git bisect reset` afterward. Keep
instrumentation temporary and redact its output.

Trace the trigger through the violated invariant to the symptom. Where safe, toggle
the suspected factor off and back on in isolation and check the working control.
If evidence only shows correlation, label the cause provisional and name the next
discriminating observation.

## 6. Prove, fix, and clean up

When a stable seam exists, add a regression test and run it red before the authorized
fix. Otherwise explain why the original loop is the better verification artifact.
Change the causal mechanism, not just its reporting. Check other callers or paths
that share the broken invariant for the same recurrence risk.

Rerun the original loop, working control, regression test, and relevant broader
checks. For intermittent bugs, compare like-for-like conditions and trial counts;
zero failures in a small sample doesn't exclude recurrence. For production-only
failures, specify the signal, affected cohort, window, and threshold for the owner
to confirm recovery or reopen. Distinguish planned observation from observed results.

On every exit remove run-owned temporary logs, flags, fixtures, recordings,
breakpoints, and instrumentation; report any residue.

## Report

Return:

- **Root cause:** trigger, mechanism, affected path, and confidence.
- **Evidence:** decisive observations, rejected alternatives, and gaps.
- **Fix:** mitigation versus repair, changed files, and why the change works.
- **Verification:** commands, before/after results, controls, and broader checks.
- **Remaining risk:** unresolved uncertainty or unsupported environments.
- **Prevention:** concrete regression guard or detection improvement tied to the cause.
