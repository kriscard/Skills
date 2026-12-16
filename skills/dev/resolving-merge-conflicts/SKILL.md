---
name: resolving-merge-conflicts
description: "Use when diagnosing or resolving conflicts in an in-progress Git merge or rebase."
---

# Resolve merge and rebase conflicts

Honor the requested stopping point. Diagnosis is read-only. Permission to edit
isn't permission to stage, finish the operation or push. Reuse explicit grants;
don't ask again for an authorized step. Never skip, abort, reset or force-push
as a fallback.

## Establish both intents

1. Inspect `git status`, `git ls-files -u`, staged and unstaged diffs, and the
   active operation's commits. Record unrelated edits, existing resolutions and
   auto-merged paths. If the operation is unclear, stop rather than guessing.
2. Inspect each available index stage (`git show :1:path`, `:2:path`, `:3:path`):
   base, ours, theirs. In a merge, ours is `HEAD` and theirs is the incoming side.
   During a rebase, ours is the result built on the new base so far; theirs is
   the commit being replayed (`git rebase --show-current-patch`). A missing stage
   may reflect an addition or deletion. Don't choose a side by label alone.
3. Compare each side to the base. Use commit messages, callers, tests and available
   issue or PR context to identify which behavior each side protects. Check moved
   paths and related auto-merges; a clean textual merge can still break a contract.

## Resolve and verify

- Preserve both intents in the smallest compatible edit. For example, carry a
  validation fix to the renamed handler and check its callers, rather than
  resurrecting the old file. Respect deliberate deletions. Resolve source inputs
  before regenerating derived files with trusted project tooling when authorized.
- If requirements conflict, a binary choice is unclear or existing edits overlap,
  preserve the work and ask the specific behavior question with options and impact.
  Don't invent a compromise or accept an entire side to clear markers.
- Review the result against both intents. Check for leftover markers, run relevant
  checks for both behaviors and meet repository gates. Inspect script effects first.
  Report failures or unavailable proof; don't broaden repairs to unrelated code.
- When authorized, mark only reviewed resolutions with `git --literal-pathspecs add -- <quoted-path>` or
  `git --literal-pathspecs rm -- <quoted-path>` for an intended deletion. These act on whole paths; stop if
  unrelated hunks would be included or lost. Review `git diff --staged`,
  `git diff --staged --check`, `git ls-files -u` and status. Don't unstage clean
  merge results or include unrelated staged work in a continuation.

## Continue only within scope

With completion authorized, no unmerged entries, the intended index and required
checks satisfied, use `git merge --continue` or `git rebase --continue` as
appropriate. Reinspect after each stop, including empty patches and hook failures.
Continue through further conflicts only if authorized for the whole operation.

Verify operation state, resulting history, net change and preserved local work.
Rerun affected checks on the final result, especially after further replay or hook
edits. Report what was resolved, which revision or working state was checked,
remaining decisions and whether the operation is still in progress. A completed
local rebase doesn't authorize a push.
