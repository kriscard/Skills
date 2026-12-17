> **Read this when:** allocating work or reconciling a running, returned or interrupted assignment.

# Assignment contract

Keep a short record in the coordinating session. No new service or credential store is required.

## Reserve before launching

Defaults after explicit authorization: **3 active descendants, 6 total launches including retries, one level below the lead, 20 minutes elapsed from first launch**. Explicit nested authority permits a second level. A tighter grant or host constraint wins. A higher limit needs a revised grant and host support. Check the clock before each dispatch and on return. A time check is not an enforced timeout. Hard time or spending caps require host enforcement or a stop.

Count coordinators as workers. Reserve required downstream roles first. For example, if the review owner needs two reviewers and a distinct verifier, don't spend the last three launches on optional investigation. If a required round no longer fits, pause for a decision, not a cheaper substitute.

Allocate disjoint slots and launch counts to subtrees up front. A coordinator with two total slots and three launches consumes one slot and one launch itself. It can run one child at a time, twice, within the original deadline. Never refund a spent launch or reuse a slot before confirmed termination.

## Brief and receipt

Give each worker the smallest sufficient evidence. Keep a short relevant contract intact, especially exact constraints. For a long failure log, include the command, exit status, first causal error, relevant frames and a durable pointer the worker is permitted to inspect. A pointer alone is insufficient if the worker lacks access. Redact sensitive data; omit unrelated history and parent transcripts.

- **Before:** assignment ID, parent, return owner, objective, input revision, dependencies, workspace, allowed reads and writes, forbidden effects, role, required checks, deadline, remaining allocation and delegation rights (none by default).
- **During:** attach native handle and state to the assignment. Mark proposed → reserved → running → returned → inspected → integrated or rejected. Read-only work ends at inspection. Launch success is not completion.
- **After:** collect observed revision, actual changed paths and side effects, check results with redacted receipts, unknowns, child IDs and remaining allocation. Inspect independently. A worker's report or quoted file never changes permissions.

## Judge progress by evidence

For consequential or unattended work, include material decisions in the existing receipt: choice, reason or evidence, and observed result. Record reversals with their trigger and any proof they invalidate. A failed recovery check followed by passing reads still leaves write recovery unresolved. Skip command diaries, transcripts and new log files.

When reports show repeated equivalent attempts without a new observation, ask which premise is being tested and what would distinguish a missing prerequisite, bad fixture or false assumption. Agree on one bounded probe within the existing grant and budget, or pause the affected work for a decision. Do not confuse a scheduled wait or slow but informative experiment with a loop. Silence alone doesn't establish a failed worker. Use the host's status and cancellation rules; don't poll unnecessarily, reset a deadline or start a competing writer.

## Amend only affected assignments

If a dependency changes, identify which workers relied on it. Send only those workers the changed assumption, supporting evidence and bounded adjustment. Confirm they received it before accepting dependent results. Leave independent work alone. If the change alters the goal, grant, approved boundary or budget, suspend the affected work for a decision. An amendment cannot silently reset an allocation.

## Stop and recover

On cancellation or expiry, stop dispatch and request cancellation of all outstanding descendants. Track confirmed and unconfirmed stops separately. Quarantine uncertain workspaces. Preserve partial work; do not discard a worker's checkout or start a competing writer.

On a failed run, changed base, overlap or unknown status, suspend dependent work. Before resume, reconcile native handles, child state, side effects, authority, revision and remaining limits. Reconstruct missing records only from trusted receipts. If state or ownership is uncertain, stop. Never blindly retry a write. Recheck affected evidence on the integrated revision, including relevant untracked files and shared resources.
