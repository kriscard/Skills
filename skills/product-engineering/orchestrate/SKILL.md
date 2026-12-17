---
name: orchestrate
description: Plan or coordinate explicitly requested independent engineering work with native host workers. Use for workstream ownership, bounded parallel or nested execution, integration, cancellation and recovery. Not the Orchestrator CLI and not permission to launch workers.
---

# Orchestrate

Keep one lead accountable for the integrated result. The calling workflow owns technical decisions, acceptance and any review loop. Do not call a separate orchestration skill or restart Kstack in a worker.

## Decide whether to split

- **Direct:** keep a small or coupled task with its owner. When asked only for a plan, return the split and dependencies without dispatch.
- **Read-only:** independent questions can share a frozen snapshot while no writer changes it. Ask for observations and counterevidence, not consensus.
- **Writers:** parallelize only settled contracts, separate workspaces and disjoint mutable resources. Include generated files, ports, databases, fixtures and external state. Sequence a shared contract under one owner before splitting. Permission to delegate does not itself authorize worktree creation, edits, integration or cleanup.
- **Nested:** only a named coordinator with explicit subtree authority may dispatch children. Ordinary workers and reviewers cannot fan out.

## Before dispatch

| Priority | Load when | Reference |
|---|---|---|
| 1 | Assigning work, budgeting, accepting results, cancelling or resuming | [Assignment contract](references/assignments.md) |
| 1 | Binding a permitted assignment to Pi | [Pi](references/pi.md) |
| 1 | Binding a permitted assignment to Claude Code | [Claude Code](references/claude-code.md) |

Require explicit delegation authority. Check actual tools, profiles, workspace restrictions, result delivery and cancellation before launch. Mark each required capability available, absent or unknown. Distinguish a promise in a prompt from an enforced restriction. Removing edit tools alone cannot neutralize an unrestricted shell or external tool. If a mandatory guarantee cannot be demonstrated, do not dispatch.

Inherit the operator's model unless specified. A fresh context, independent reviewer and named model are separate requirements. If optional parallelism is unavailable, disclose that and work sequentially only when still authorized and equivalent. Otherwise return **blocked**, naming the missing capability. Do not silently change executor or model. Authentication belongs to the host.

## Return to the owner

Compare actual effects and receipts with each brief and input state. Reject out-of-scope changes and stale results. The lead alone integrates authorized work in dependency order. Hand the resulting state to the original owner for verification at the required boundary. Report pending workers, conflicts and unavailable proof separately. No publication, destructive cleanup or new delegation follows from completion.
