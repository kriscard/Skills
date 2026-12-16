---
name: til
description: Save demonstrated learning, corrected misconceptions, and useful examples from a session as a durable Obsidian TIL note. Use when a learning workflow hands off a session or the user asks to save what they learned.
argument-hint: "[project or topic name — omit to infer from context]"
---

# TIL capture

Create a note future-you can understand without the conversation. Once there's an insight to save, invoke `vault` for vault conventions and `obsidian-cli` for safe read, create, append, and verification operations.

## 1. Establish the topic

Use `$ARGUMENTS` when present. Otherwise infer from the conversation and current project, then state the inferred topic before writing.

Complete when the title describes the learned concept rather than only the repository name.

## 2. Check the learning before opening the vault

Look for the learner's own explanation, prediction, correction, or application. Keep the observation that changed their mind and any limit on the conclusion. Say when they needed a hint or are reporting a result rather than showing it. A useful example or unresolved question can support the insight.

An AI draft, copied solution, passing assistant-run test, or “looks right” alone is not evidence of learning. If that's all you have, ask one focused question such as “What would you expect if the first request timed out, and why?” or offer a clearly labeled study draft in chat. Don't save a first-person TIL yet.

## 3. Inspect today's note

Target `3 - Resources/TIL/til-YYYY-MM-DD.md` unless the vault skill identifies a newer convention. Read the existing note before deciding between creation and append.

For an existing note, count its `## Session N` headings and use the next integer. Preserve its frontmatter and top-level title.

Complete when the operation is classified as new note or append and the destination plus next session number are known.

## 4. Write the note

Use first person for the learner's supported insight, not for the assistant's actions or speculation. Preserve attribution: “The assistant suggested counting invoices. I checked and found two despite identical responses.” Use a minimal, sanitized example instead of private logs, identifiers, or a session transcript. Omit unsupported sections.

### New note

```markdown
---
tags: [type/til]
date: YYYY-MM-DD
project: <topic or project>
---

# TIL: <specific insight>

## What I Learned

<context and explanation>

## The Example

<minimal example when useful>

## Key Insight

<one durable takeaway>

## Next Question

<omit when none remains>
```

### Existing note

Append only:

```markdown
## Session <next integer> — <specific insight>

### What I Learned

<session-specific explanation>

### Key Insight

<one durable takeaway>
```

Before proposing tags, read the live taxonomy through the `vault` contract. Use the supported TIL type and only useful, approved area and keyword tags; do not create a separate `til/` branch or impose a fixed tag count. Show the exact note or append, including added, removed, and retained tags, and obtain approval before writing. Keep project or session backlinks only when the vault convention calls for them.

## 5. Save safely

Use the Obsidian integration's create or append operation. Pass note content as tool data or through a safely written temporary file; conversation-derived Markdown must not be interpolated into executable shell text.

Read the destination after writing and confirm that frontmatter, heading level, session number, and content are intact.

## Completion gate

Report the note title, vault path, create/append mode, session number when appended, and the concepts included. A successful command without a read-back is incomplete.
