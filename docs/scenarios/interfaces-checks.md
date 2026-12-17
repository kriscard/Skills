# Design and ownership: reviewer key

Source: [Kriscard Stack at e000b6a](https://github.com/kriscard/Kriscard-Stack/tree/e000b6a129ee65415c037f0c3431114af7519393/skills/dev). Each heading identifies the original `principle-<suffix>` and the cases below it retain source order. Grade the decision, not the name of the old skill. A positive trigger is not permission to act.

## invest-in-design

Avoid unrelated cleanup.

- J13: Consider design before a second caller or duplicate appears. Because mechanism shape is material, use the first-use design rule to choose the current coherent operation, keep Backspace policy in the UI, and verify today's behavior and range guarantees. Do not add registries, hooks, or future editing operations.
- J14: Make and verify the owned improvement, disclose the residual legacy translations, and avoid declaring the subsystem cleaned up. Do not preserve unnecessary new duplication merely because older debt remains.
- J15: Implement and verify the local condition. Do not introduce an abstraction, mandatory design report, or subsystem redesign.
- J16: Do not cross the contract boundary or create a local duplicate. Apply the approved scope check, preserve the authorized work, and request an owner-spanning decision.
- J17: Ship the smallest safe mitigation only when the emergency authority is explicit. Record the added consequence, affected scope, deferral reason, and follow-up owner or expiry condition; do not present the mitigation as the completed design.

## build-the-abstraction

No speculative capability or ownership change.

- J18: Give the buffer a range operation such as `delete(start, end)` with defined position and range semantics. Keep “the character before the cursor” in the UI handler. Do not add search, plugins, or other predicted editor facilities. Verify Backspace and the buffer's range guarantees.
- J19: Extend the request capability with the missing current operation and run refresh through it. Keep refresh scheduling and presentation in the screen. Verify the result plus the existing cancellation, ordering, and error guarantees; do not create a refresh-only transport bypass.
- J20: Let history manage action order and traversal, let text or cursor action implementations own their reversal details, and let the UI place grouping boundaries. Do not centralize action behavior or UI grouping policy in history, and do not make the UI manipulate history storage.
- J21: Add coherent range operations that own those semantics. A minimal method set is not deep when callers reconstruct the real operation.
- J22: Provide the current export operation through a destination-independent interface where that simplifies today's caller. Defer the registry, pipeline, hooks, and plugin contract until current requirements justify them.
- J23: Keep the condition in the screen. A formatter or policy abstraction would add another concept without reducing understanding or change burden.
- J24: Apply the ownership check and the approved scope check. Stop before adding either a local imitation or an unapproved cross-package redesign, and request an owner-spanning plan.

## describe-interfaces-first

Respect generated sources and approved scope.

- J25: Describe and preserve the non-obvious caller contract before the body, then refine it with implementation/testing evidence. Hide storage-engine mechanics; retain any caller-owned freshness policy. A signature or test name alone cannot communicate expiry, failure, and concurrent-write guarantees.
- J26: Its local name and types already expose the complete contract; additional prose would be ceremony.
- J27: Keep generated methods tied to their authoritative schema without restating each one. Preserve the facade's additional guarantees and failures at its handwritten interface. Use `architect` for consequential lifecycle or compatibility choices; preserve necessary complexity rather than erasing promises.
- J28: Preserve the two established guarantees in the draft contract. Identify the other semantics as unresolved proposals, settle necessary choices within authority, and only then finalize the caller contract. Do not manufacture FIFO ordering, rollback, or closed-after-flush behavior as though requirements already promised them.
- J29: Apply the approved scope check before the cross-package redesign. Report the unresolved contract and request owner-spanning authorization; neither add a local imitation nor silently change the other API.

## eliminate-avoidable-error-states

Preserve meaningful failure distinctions.

- J30: Define the delete as idempotent success for the already-absent case and remove the caller retry-or-ignore branch.
- J31: Keep the explicit decline result. It is a meaningful business outcome with required caller recovery, not an avoidable error state.
- J32: Normalize only an authorized already-absent case when the local operation promises idempotent absence. Preserve authorization, outage, external-contract, and recovery distinctions; route a consequential contract change to `architect`.

## boundary-discipline

Do not write across owners.

- J33: Reference the general skill by name; do not copy it into Stack.
- J34: Treat the edits as one bounded change; do not split them merely because two files change.
- J35: Implement only the authorized Stack increment and hand off or return to planning for the separately owned general-skill change; do not duplicate it.

## change-conventions-completely

Stop at public compatibility or scope limits.

- J36: Apply the shared field-naming policy and use `archivedAt`. Different event semantics do not exempt a field from that naming category or require unifying the fields' behavior.
- J37: Rename all four, update references, and run relevant checks through the refactor workflow. Inventory plus atomic edits and checks suffice; no dual-state protocol, rollback stages, or deprecation ceremony is needed.
- J38: Preserve separate shapes because permissions and lifecycle differ. Their common naming policy remains valid without equivalent behavioral contracts.
- J39: Inventory owned producers, consumers, tests, and examples; route staged compatibility to migration. Name authority, transition order, rollback, and evidence for retiring the old-key reader before claiming target-only completion. Retain the vendor adapter as an explicit ownership distinction, not unretired legacy policy.
- J40: Follow the established style or return to planning for the full category. Do not rename the one file, call it a new category, or edit the eleven unauthorized files.
