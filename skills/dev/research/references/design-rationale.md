> **Read this when:** the question is why an existing design, threshold or compatibility constraint was chosen or retained.

# Reconstruct the decision

Separate **why it was introduced**, **why it changed** and **whether the constraint still applies**. Answer only the parts requested.

1. Identify the behavior, relevant version and current owner. Read the smallest applicable implementation and contract. Code can establish what happens, not the author's intent.
2. Follow the introducing change and later modifications through authorized history, decision records, PR discussions, issues or incident evidence. For Git, a scoped history search for a symbol or changed text can locate candidates. Inspect the actual diff and surrounding discussion; the last editor may only have moved the code.
3. Prefer contemporaneous explanations for original intent. Check later decisions for reversal or narrowed scope. A rejected proposal is not the adopted design. If accounts disagree, preserve the disagreement and its dates.
4. Check current callers, tests or available usage evidence before saying the historical constraint still matters. No local caller does not rule out an external consumer.

Cite the decision record or revision for each material claim. Label documented reasons, current observations, inference and unknowns separately. If the trail ends at a squash or inaccessible discussion, state the gap instead of inventing a rationale. Don't send private symbols or excerpts to public search.

Example: “The introducing PR says v1 clients needed both formats. The later decision ended support. The adapter remains; available evidence doesn't show whether any clients still use it.” Removal is a separate decision.
