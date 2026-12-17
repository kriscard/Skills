> **Read this when:** deciding whether a lesson warrants a new rule, a change to an existing owner or no action.

# What earns a change?

A candidate should change a decision an otherwise capable engineer could reasonably get wrong. Ask what triggered it, which evidence matters, what happens instead and when the opposite choice is correct.

- **Principle:** a reusable trade-off with a recognizable trigger and a stopping boundary. Prefer one short exception in an existing reference. Reject slogans and universal rules inferred from a single preference.
- **Workflow handoff:** a recurring job falls between owners or two owners repeat it. Name the entry condition, one accountable owner, phases, gates, proof and return point. Route rather than copying workflow instructions.
- **Reusable skill:** there is a distinct user job and repeatable method that no existing owner can handle comfortably. Check installed names and likely triggers. A topic, vendor or collection of facts alone does not justify a public skill.

For a recurring mistake, distinguish missing knowledge from a mechanically detectable failure. Compare a clearer trigger with an existing schema, API boundary, fixture or CI check. Prefer the smallest safeguard that catches another representative occurrence without rejecting a valid case. If the choice depends on context, retain judgment instead of automating it. Recommend the change to its owner; recurrence grants no authority to refactor or install tooling.

For example, a team missed a duplicate charge because a retry test only checked the HTTP status. First check the existing verification guidance. If it already requires observing the effect, add a project scenario that counts charges and checks the saved order instead of proposing a new global billing skill. A pure parser test does not need a payment journey.

For each accepted proposal preserve one realistic case that should activate it and one where intervention would be wrong. Compare the decisions in fresh contexts when authorized. A file containing the right words is not proof the behavior improved.
