> **Read this when:** comparing approaches, advising on adoption or investigating competing explanations.

# Research a decision

Start with the outcome, not the proposed tool. Identify the current behavior, the problem
it causes, non-negotiable constraints and the cost of being wrong. Reuse supplied decisions;
do not reopen settled scope without new evidence.

- **Choose an approach:** compare the viable options against the same criteria. Include
  keeping or simplifying the current system when credible. Distinguish what is feasible
  from what is desirable here. Consider user impact, failure behavior, operating cost,
  migration and reversibility only where they could change the choice.
- **Explain behavior:** separate observations from hypotheses. Rank plausible causes by
  evidence. Identify the smallest observation that would distinguish the leading causes.
  A documented mechanism alone does not prove it happened here.

Lead with the recommendation or uncertainty. Give the decisive evidence, strongest objection,
and what would change the conclusion. If evidence cannot settle the choice, propose a bounded
experiment: vary one condition, observe the real effect, and state the decision rule. Do not
run it or turn a recommendation into implementation authority.

Example: a unique row proves storage uniqueness, not a single paid generation. To evaluate
request coordination, compare provider calls and charges as well as rows under concurrent
requests. State the pass/fail condition: concurrent copies must trigger at most one paid call.
After worker loss, assess recovery against the agreed retry policy; do not invent a timeout.

Done when the reader can choose, or knows exactly which missing observation prevents a choice.
