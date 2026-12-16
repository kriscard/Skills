> **Read this when:** comparing creation, wrapping, adaptation, composition,
> or access to a subsystem.

# Structural and Creational Patterns

Start with a caller that must know too much. Identify the decision or lifecycle
that would move, its owner, and what callers would still need to know. Prefer an
ordinary call or local conditional when it already keeps the knowledge local.

## Creation

- **Factory:** centralize construction when several callers repeat the same
  selection or setup. A local function may suffice. A registry adds work if each
  new case also requires updating parallel lists. Define unknown-input behavior.
- **Shared instance (singleton):** establish the required lifetime first. A
  module export does not ensure one instance across workers, and mutable process
  state may leak across requests. Give resource creation and disposal an owner;
  keep request-specific state request-scoped.
- **Builder:** useful when several construction paths share staged constraints
  or validation. Prefer a value and a constructor when callers can supply all
  inputs together. Avoid a fluent API that leaves callers to remember valid order.

## Composition

| Pattern | What it can hide | What to check |
|---|---|---|
| Adapter | Translation between an external contract and a local role | Preserve units, absence, and error meanings; do not hide a semantic mismatch behind field renames. |
| Composite | Traversal of leaves and groups under one operation | Do they really support the same operation, or must callers still branch on node type? |
| Decorator | A behavior around an existing operation, such as timing | Check wrapper order, duplicate effects, and exception propagation. A UI guard cannot enforce server authorization. |
| Facade | Setup, sequencing, and cleanup for a complete operation | Does it remove obligations or just rename every underlying call? |
| Proxy | Access to another implementation through the same interface | Check whether caching, lazy loading, or interception changes freshness, latency, or failure behavior. |

## Example: importing a report

If three importers each map an external record, open a session, upload batches,
and close the session on failure, distinguish two changes:

- A wire-format change should affect the adapter, not the session lifecycle.
- A cleanup rule should affect one session owner, not three importers. A facade
  can own the operation while callers still decide which records to import.

Check a failed batch through the import interface: what partial result is visible,
who closes the session, and can the caller safely retry? If one existing function
already owns these decisions, keep it. Separate decisions need not become separate
classes or services.
