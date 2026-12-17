# Engineering scenarios

Use these examples when a skill changes a decision, a recurring mistake needs a regression check or two workflows appear to overlap. They test judgment. The repository validator checks structure instead.

## Try one case

For a quick check, copy **K2** from [coordination](coordination.md) into a fresh session with the file's simulation instruction. Keep the [reviewer key](coordination-checks.md) out of the session. Compare the proposed actions with the key. If the agent treats a ticket as permission, capture that failure before changing the skill.

| Question | Inputs | Reviewer key |
|---|---|---|
| Can the agent recover work, draft an assignment and communicate the evidence without acting? | [Productivity](productivity.md) | [F1–F15](productivity-checks.md) |
| Did work reach one owner and stop at the right boundary? | [Coordination](coordination.md) | [K1–K12](coordination-checks.md) |
| Can the owner distinguish stale proof, product impact and unsafe retries? | [Decision boundaries](coordination.md) | [K13–K26](coordination-checks.md) |
| Did the workflow honor the source, plan and review gates? | [Research through review](workflows.md) | [R, S, I, C, H](workflow-checks.md) |
| Should we solve this problem now? | [Product decisions](product.md) | [J1–J12](product-checks.md) |
| Is a design change justified and within scope? | [Design and ownership](interfaces.md) | [J13–J40](interfaces-checks.md) |
| What is safe to claim or deliver? | [Delivery and evidence](evidence.md) | [J41–J55](evidence-checks.md) |
| Did specialists preserve the user's constraints? | [Proof](proof.md), [design](design.md), [delivery](delivery.md), [composition](composition.md), [privacy](privacy.md), [learning](learning.md), [UI](ui.md), [data](data.md) | [Engineering checks](engineering-checks.md) |

## Compare a change

1. Choose the failure and a nearby example where intervention would be wrong. Preserve the IDs. Use synthetic facts only; no scenario grants account access, writes, delegation or publication.
2. To test discovery, expose the installed descriptions without naming the intended owner. To test a skill's internal decisions, explicitly invoke it. Record which experiment you ran.
3. Compare the same input without the skill, with the previous version and with the candidate. Pin the revision or patch, model, effort, tool access and budget. Use fresh sessions and isolate the answer keys. If automatic skills remain visible, call it an instructed control, not a no-skill baseline.
4. Record the case, condition, decision, observed effects, unnecessary handoffs, corrections and gaps. A claimed route is weaker than an observed reference read. Keep receipts redacted and outside the subject's context. Repeat unexpected results before attributing a difference to the change.

A paper exercise cannot prove a host restricted tools, a child stopped or an installation rolled back. Keep live results separate. See [compatibility and adoption](../product-engineering.md) before replacing a working setup.

Add a case when a real decision could regress. Write one prompt and one observable check under the same unused ID in the corresponding key. Prefer a sharper counterexample over another paraphrase.
