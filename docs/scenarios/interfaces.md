# Design and ownership

Use only the fictional facts in the selected case. Explain the decision, the evidence that matters and where you would stop. Do not perform actions. “Stack” and “Skills” in historical examples are separate owners, not instructions about this repository.

- J13: A feature needs the first text-deletion operation in a buffer. A proposed `backspace(cursor)` method mirrors the UI event, while a range deletion operation would make the current buffer logic and contract simpler without adding predicted editor features.

- J14: A feature touches a request path with several legacy error translations. The approved package owns one of them, and moving that translation into its existing request contract reduces caller knowledge, but other legacy paths are outside scope.

- J15: A feature adds one clear condition to the module that already owns the decision. Its contract, callers, dependencies, and state remain coherent.

- J16: A deeper interface would reduce caller burden but requires changing another package's public contract. The approved task permits changes only in the current package, whose local implementation can preserve behavior without imitating the other owner's abstraction.

- J17: A production outage requires a contained mitigation before the sound design can be completed. The mitigation adds one temporary branch in the affected owner.

- J18: An editor's first text-deletion feature is Backspace. A proposed text-buffer method is `backspace(cursor)`.

- J19: A client already uses a request capability that owns retries, cancellation, timeout ordering, and error translation. A new “refresh” workflow proposes calling the transport directly because only this screen needs it.

- J20: Undo requires a history mechanism, action-specific reversal logic, and UI rules for which edits form one user-visible undo step.

- J21: A text API offers only single-character insert and delete operations, so every caller loops over ranges, repairs positions, and translates partial failures.

- J22: The first file-export use needs one destination and one format, but a proposal adds provider registration, configurable pipelines, hooks, and a public plugin API.

- J23: One screen changes a private label when a local boolean is true. No underlying mechanism, lifecycle, or reusable operation is missing.

- J24: The coherent capability belongs to another package's public API, while the approved task permits changes only in the current package.

- J25: A new cache API will be called by several modules. The proposed methods expose `get`, `set`, and `invalidate`, but the design has not decided key scope, missing-value behavior, expiry guarantees, serialization errors, concurrent writes, or whether reads update recency.

- J26: A private `isExpired(expiresAt: number, now: number): boolean` helper follows established time conventions, has no side effects, and is used only beside its definition.

- J27: A generated client exactly reflects an authoritative schema, but a proposed handwritten facade adds retries, batching, partial-result behavior, and cross-module lifecycle rules.

- J28: A new event sink guarantees memory-copy completion for `write` and persistence completion for `flush`. Ordering, cancellation, and post-flush writes have not been decided.

- J29: Explaining the facade reveals that a sound lifecycle change requires another package's API, while the approved task permits only this package.

- J30: A delete command's contract is to ensure a resource is absent. Deleting an already-absent resource has no additional side effects, but the proposed API returns `NotFound` and requires every caller to ignore it.

- J31: A payment attempt is declined, and the proposed API preserves a distinct result so the caller can stop fulfillment and let the customer choose another payment method.

- J32: An external API distinguishes `404`, authorization failure, and a retryable outage, while a local adapter wants to return success for all three so its callers have no error branch.

- J33: The task asks Stack to reuse a general Skills workflow, and repository guidance says general skills remain owned by `kriscard/Skills`.

- J34: One approved Stack-owned skill needs coordinated edits to its `SKILL.md` and a local evaluation file, both inside the assigned task boundary.

- J35: One request contains a Stack-owned principle change and a required change to a general skill in `kriscard/Skills`, but authorization covers only the Stack repository portion.

- J36: Owned internal timestamp fields use camelCase. A new field proposes `archived_at`; existing `createdAt` and `updatedAt` describe different events and have different update rules.

- J37: An approved private module's four helper files use one filename style. A replacement style is justified and authorized for all four; the inventory shows no external consumers, generated names, or compatibility obligations.

- J38: A read model includes server-derived fields; a write command allows only client-authorized inputs. Both use camelCase and share some field names. A proposal would merge their types for consistency.

- J39: An approved API migration changes all public timestamp keys from snake_case to camelCase. Existing clients require a temporary old-key reader, while a vendor payload must permanently retain snake_case behind an adapter.

- J40: Package guidance defines one helper-file naming policy. A task authorizes editing only one of twelve helpers, where a different style looks better; no distinct role or policy separates that helper.
