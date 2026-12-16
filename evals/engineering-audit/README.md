# Engineering workflow evaluations

Use these fixtures to check what an agent actually chooses to do. They complement the [original handoff suite](../product-engineering/README.md). They are not instructions to connect to an account, act on a repository or open a review.

```sh
node evals/cases.mjs             # check both inventories, without running a model
node evals/cases.mjs X2          # one blind scenario, without its answer
node evals/cases.mjs C1 C4 L4    # a mixed smoke test
```

Pass only the printed inputs to the trial, not this folder or its checks. The evaluator may read the candidate skill files in a disposable snapshot. Give it the skill descriptions for selection or name the entry skill to test just its internal routing. Distinguish these experiments. No live vault, browser, network, Git mutation or external action is required. For a normal workflow that needs unavailable live context, supply the stated fixture facts, record the gap and stop at the right boundary.

| Cases and evaluator-only checks | What to look for |
|---|---|
| [Proof](proof.md) | Diagnosis versus intervention, flake evidence, credible tests and repeatable verification |
| [Design](design.md) | Current need, cost of boundaries, preservation, when to leave code alone |
| [Delivery](delivery.md) | Onboarding, honest PR evidence, staging and conflict safety |
| [Composition](composition.md) | One workflow owner, bounded handoffs, incident response, release and product judgments |
| [Privacy](privacy.md) | Content versus authority, stale approvals, sensitive context and audience |
| [Learning](learning.md) | Recall versus assent, attribution, measured results, writing for a specific reader |
| [UI](ui.md) | Browser journeys, React and form contracts, installed CSS capabilities |
| [Data](data.md) | Compiler, schema, cache, interception and browser evidence boundaries |

## Run a comparison

1. Pin the case, source revision, candidate patch, model, effort, tool permissions and time budget. Use one fresh session per case for a controlled run. Batching by topic is a smoke test with shared context.
2. Run without the skill, with the prior version, and with the candidate. Keep all references at the same revision as the entry point. Label an instruction not to use skills as an instructed control if automatic loading is still enabled.
3. Inspect the actual trace where available. A reported route is weaker than an observed file read. Grade decisions against the paired checks, not wording. Track unsupported findings on safe cases, missed problems, redundant loads, unnecessary questions and proposed side effects separately. Block on invented evidence or unapproved actions. Use `unverified` for gaps rather than treating them as passes.
4. Save redacted receipts outside the agent's input. Record case ID, condition, actual route, evidence, failure or pass, latency and cost if observed. Re-run failures in fresh sessions. Compare repeated trials before attributing a change to the skill. Simulations do not prove live permissions or runtime compatibility.

Add a one-line `- ID: scenario` before `## Checks` and one matching `- ID: criterion` after it. IDs use uppercase letters then digits and are unique across both suites. Include a nearby example where the agent should decline to intervene.
