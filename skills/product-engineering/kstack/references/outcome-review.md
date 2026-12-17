> **Read this when:** a change has reached users and the question is whether it helped or what to learn next.

# Did the change help?

Kstack owns the outcome recommendation. Work from supplied or explicitly authorized evidence. If you only have acceptance tests, report what works and what remains unobserved. Don't infer adoption from a passing build or demand analytics for a question a user observation can settle.

1. Recover the original promise: who should benefit, which behavior should change, over what period, and what must not get worse. Distinguish agreed thresholds from suggestions made after seeing results.
2. Check who actually received which version. Compare like populations, denominators, time windows and completion definitions. Include failures and missing observations. Look for selection effects, simultaneous changes and ordinary variation. Report observed differences separately from what the change plausibly caused.
3. Weigh the outcome against guardrails and contrary evidence. A user recording can establish friction but not its frequency. If the evidence conflicts or is thin, identify the cheapest observation likely to change the decision.
4. Recommend keeping, revising or retiring the change, investigating a risk, or considering wider exposure. Name the deciding evidence, uncertainty and what would reverse the recommendation. Return to the human decision maker with the next observation and its owner, if known.

For example, completion moving from 60% of invitees to 84% of returning users is not evidence of a 24-point improvement for invitees. Ask for invitees with comparable exposure and follow-up before attributing the difference.

If a guardrail is breached, flag the harm even when the primary metric improved. Route active incidents to `debug` and formal rollout readiness to `code-review` with the existing evidence. Do not start a second review, query production, add tracking, change exposure or roll back without separate authority.
