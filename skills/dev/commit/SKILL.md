---
name: commit
description: Create a conventional commit and optionally push it safely.
disable-model-invocation: true
---

# Commit

Commit only when requested. A proposed message or grouping needs no index changes.
Follow repository policy, including required checks and signing. If mandatory
disclosure conflicts with the attribution rule below, stop before staging and
resolve the conflict with the user. Never silently bypass repository policy.

## Inspect before staging

- Record the branch and starting `HEAD` hash (`git rev-parse --verify HEAD`), or
  confirm an unborn branch. Inspect `git status`, `git diff --staged`, `git diff`
  and relevant untracked files. Distinguish existing staged and unstaged hunks,
  including where the same file has both. Preserve that distinction throughout.
- Stop for an in-progress merge/rebase or unresolved index; use the operation's
  own workflow. Stop if there's nothing in scope.
- Honor the requested scope. Group by one independently understandable, reversible
  change: a fix and its regression test belong together; an unrelated rename
  usually doesn't. Don't split by directory or layer. Ask if intent is unclear.

## Select the commit content

Choose before touching the index. Quote each path and use Git's global
`--literal-pathspecs` option: `--` alone ends options, not wildcard expansion. Don't reset,
stash, unstage someone else's work, sweep in a directory or use `git add -A`,
`git add .` or `git commit -a`.

- **Index contains only intended work or is empty:** keep selected hunks as-is.
  For a staged-only request, add nothing. Otherwise add whole in-scope files by
  name (`git --literal-pathspecs add -- <path>`) or select only intended hunks (`git --literal-pathspecs add -p -- <path>`).
  Review the complete `git diff --staged` and remaining unstaged diff. Use
  **index mode** below.
- **Unrelated work already staged on separate paths:** if the intended change
  consists entirely of whole tracked files, review `git --literal-pathspecs diff HEAD -- <paths>`
  and preview `git --literal-pathspecs commit --dry-run --only -- <paths>`. This **whole-path mode**
  takes the working-tree contents of named files, not their staged hunks.
- **Mixed selection that cannot be isolated safely:** for example, unrelated
  staged hunks and a requested partial file. Leave both index and working tree
  intact and ask for an isolation plan. Don't commit the whole index or file.

## Review and commit

1. Review the exact candidate, including new files and deletions. Exclude secrets,
   private keys, unintended generated output and unrelated changes. If unsafe,
   stop and report without echoing values. Recheck the selection if anything moves.
2. Use relevant checks and required gates. Inspect scripts and hooks before
   execution. A passing check with extra local edits doesn't prove the selected
   change alone. Verify the exact candidate when safe or state the limitation;
   don't bypass required checks.
3. Write `<type>: <subject>` or `<type>(<scope>): <subject>`. Use an imperative
   subject (≤72 characters, ideally ≤50). Add a brief body only for non-obvious
   rationale. Do not add AI or Claude attribution.

Run only the selected mode:

- **Index:** `git commit -m "fix(auth): handle expired tokens"` (no paths).
- **Whole-path:** `git --literal-pathspecs commit --only -m "<message>" -- <paths>` with the exact previewed selection.

## Verify the outcome

- **Hook failure:** recheck `HEAD`, status and both diffs. Don't bypass hooks,
  amend or retry blindly. If no commit was created, fix only safe in-scope
  mechanical issues; otherwise ask. Repeat selection and affected checks after
  edits, preserving partial staging. Retry as a new commit only if still appropriate.
- **Success:** verify the new `HEAD`, parent (or initial commit), subject and actual
  patch with `git show --format=raw HEAD`. Compare status and both diffs to the
  starting state: unrelated work must remain on the same side of the index.
  Rerun affected checks if hooks changed the result. Stop on unexpected changes
  rather than rewriting history or pushing.
- **Push only if requested:** check `git status -sb`, branch, remote, destination and all outgoing
  commits are in scope. Ask before setting an upstream. Use a normal explicit
  push; no implicit force or history repair. Verify the destination ref's OID
  matches the intended commit, not just a successful exit or local tracking state.
  Recheck `git status -sb` for unexpected ahead/behind state.

Return the commit hash, checks and important limits, what was left out, and any
requested push result. If the user has not decided about pushing, ask after verification. If blocked, report the actual state instead.

## Conventional Commit Types

| Type | When |
|------|------|
| `feat` | New capability |
| `fix` | Bug fix |
| `refactor` | Code change with no behavior change |
| `test` | Adding or fixing tests |
| `docs` | Documentation only |
| `chore` | Tooling, deps, config |
| `perf` | Performance improvement |
| `style` | Formatting, whitespace |
