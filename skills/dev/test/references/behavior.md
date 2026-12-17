> **Read this when:** writing, changing, reviewing, or deciding to keep a test; use it to make the test prove observable behavior rather than implementation structure.

# Test behavior, not implementation

A durable test calls the system the way a consumer does and asserts what that consumer can observe. Internal refactors may change the route to the outcome without changing the contract.

## Define the contract

Write the behavior as:

```text
Given <observable preconditions>
When <public action>
Then <observable outcome>
```

The consumer may be a user, caller, operator, downstream service, or assistive technology. Observable outcomes include returned values, rendered semantics, persisted state, emitted protocol messages, externally visible side effects, and documented errors.

Completion: the test name and assertions describe the same consumer-visible contract.

## Exercise the public surface

Call exported functions, public methods, HTTP endpoints, commands, component interactions, or documented events. Reach into private state only when that state is itself the supported contract.

Assert literal expected outcomes or fixtures defined independently from the production calculation. Reusing the implementation's helper, query, serializer, selector, or algorithm to calculate the expected value can make the same defect appear on both sides of the assertion.

Prefer one decisive behavioral assertion over a list of incidental calls. Interaction assertions are appropriate when the interaction is the contract—for example, publishing a required event or invoking an external protocol exactly once—not merely because a spy is available.

Completion: implementation internals can be renamed or reorganized without changing the test while a broken public outcome still fails it.

## Challenge a green result

Name a plausible wrong implementation that could pass: a no-op, constant result, stale fixture, or unconditional rejection. Use the smallest safe control that distinguishes it. For example, a denied edit alone could pass if all edits fail:

- Seed a known record and confirm the initial value through a public read.
- As a reader, attempt a different value. Assert the specified denial and read back the unchanged record through an authorized observer.
- With only the role changed to editor, require success and read back the new value.

For asynchronous work, await the relevant completion or failure signal before asserting absence. A check made before the worker ran proves nothing.

Where practical, run against known-bad behavior in an isolated fixture and verify the intended assertion fails, not setup. Stay within edit scope. Distinguish a passing negative case from a test actually observed failing on a defect.

## When the product itself uses an agent

For a probabilistic workflow, define the user task and acceptable final state before
comparing implementations. Score the answer, actual effects and effort separately.
A convincing confirmation with no saved record fails. A correct final record with
two charges also fails. Accept equivalent valid solutions, not just one expected trace.

Use matched inputs, starting state, permissions and retry budgets. Record first-attempt
success separately from eventual completion and reliability across repeated runs.
Include failed attempts and human corrections in time or cost per verified completion;
if none completed, report that rather than a ratio. A deterministic invariant still
needs a direct assertion, not repeated model calls.

## Use doubles by scope

The selected boundary determines what is real:

- Keep the subject and the behavior-bearing path real.
- Replace dependencies outside the chosen scope when they are slow, destructive, nondeterministic, unavailable, or controlled by another system.
- Check relevant payloads, errors, and timing against an independent schema, contract fixture, or authorized sandbox. State which integration remains unproved.
- Assert outcomes first; assert calls only for contractual interactions.

A unit test may replace a repository. An integration test for that repository must keep it real. An HTTP handler test may replace a remote payment provider while keeping routing, validation, authorization, and response mapping real.

Completion: doubles sit outside the declared observation boundary and cannot make the subject pass without producing the expected outcome.

## Decide what to keep

For proposed or generated tests, verify discovery and execution, reliable results from fresh state, and a distinct failure the existing suite would miss. Compilation, more covered lines, a configured mock call, or a refreshed snapshot alone proves none of these.

Prefer extending a nearby case over duplicating its setup. Keep fixtures minimal, names specific to the behavior, and failures readable: include the relevant input and expected versus actual outcome, not a full state dump. Consolidate overlapping cases only after mapping each distinct risk to a surviving assertion. Review changed snapshots for meaning; never bless drift just to quiet a failure.
