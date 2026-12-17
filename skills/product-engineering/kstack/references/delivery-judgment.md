> **Read this when:** ownership, PR grouping, approved scope, proof or revision identity affects delivery.

# Delivery judgment

- **Boundary discipline.** Keep each change with the owner of the behavior or state. Separate proposals when owners differ. Do not create a local imitation to evade a missing grant. Skip ownership ceremony for a routine local edit.
- **One goal per PR.** Use `create-pr`'s independent acceptance and rollback test even when a combined diff is easy to read. Do not regroup approved work or publish without authorization.
- **Stop on plan drift.** `implement` distinguishes delegated mechanics from an unapproved path, contradicted premise or changed behavior. Preserve work and return the concrete discrepancy for a decision rather than silently replanning.
- **Evidence follows the commit.** `code-review` checks the exact head, base, stack dependencies and expected proof. A recreated commit is not the same binding. Even with unchanged code, a new required check can invalidate readiness. Reassess affected results before claiming readiness.
- **Prove real behavior.** `test` should exercise the boundary named by acceptance. A mock, unit test or different device cannot prove an unobserved integration. Do not demand a UI journey for an internal invariant already proven at its public API.
