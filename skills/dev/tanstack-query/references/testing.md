> **Read this when:** tests or executable evidence are requested or affected for TanStack Query behavior.

# Testing TanStack Query behavior

Load `test` and choose the narrowest boundary that proves the consumer-visible cache behavior. Use
the installed runner and repository conventions.

## Harness

- Create a fresh `QueryClient` per test or per isolated wrapper. If a shared helper is established,
  clear it between tests and prevent parallel cache leakage.
- Set query retries to `false` for deterministic error tests unless retry behavior is the subject.
  Per-query retry options override client defaults.
- Control `gcTime` only when the runner's open-handle behavior or the scenario requires it; do not
  globally distort production cache policy merely for tests.
- Exercise imperative reads and cache identity on the real client. Use a mounted observer for
  active invalidation and background refetch, and the real provider/hook/component for adapter or
  UI claims. A client-only read does not install a persistent observer. Do not mock the hook or
  cache whose behavior is at issue.
- Await observable state with the runner's async utilities rather than sleeps. Account for v5
  `status` and `fetchStatus` separately.

## HTTP and MSW boundary

For cache-only behavior a controlled promise can be enough. When transport, cancellation or
parsing is in scope, keep the real fetcher and decoder; use `msw` for installed HTTP handlers
and cleanup. Do not also stub the hook or client. Assert request details only when they are the
contract. A simulated response cannot prove the real service honors that contract.

### Distinguish initial failure from failed refresh

With retry controlled, return a 200 with invalid fields to an empty query: the real decoder
must reject and no invalid data should enter the cache. Then start with a valid result, change
the response to the malformed payload, trigger a refetch and **wait for it to fail**. On an
ordinary v5 observer, expect `isRefetchError` and the last valid data, not an empty first-load
error. Assert the intended warning/recovery at the UI only if that behavior is in scope. Merely
seeing the old data can pass before the refresh even starts.

## High-value cases

Cover only branches changed by the task:

- overlapping reads of one key share work; changed inputs select distinct entries. A later stale
  read may refetch even with the same key;
- by default, invalidation refetches active, enabled, non-static queries. Check stale state rather
  than an immediate request for inactive entries; disabled observers alone do not trigger a fetch;
- an offline `online` query/mutation pauses without calling transport, exposes paused fetch state,
  and continues on reconnect; `always` / `offlineFirst` behavior is tested only when configured;
- cancellation reaches the request signal and stale work cannot overwrite newer/optimistic data;
- successful mutations update or invalidate the intended entries and failed optimistic writes roll
  back without losing unrelated concurrent changes; for same-resource optimism exercise
  A-failure/B-pending, one-success/one-failure in both orders, both failures in both orders, and both
  successes; overlapping settlements do not refetch over a still-pending related optimistic write;
- hook-level mutation callbacks cover every invocation, while adapter per-call callbacks and
  `mutateAsync` composition are tested for consecutive/out-of-order calls when UI behavior depends
  on them;
- persisted paused mutations restore with a matching default mutation function and do not race
  initial query restoration when persistence is part of the task;
- scoped mutations serialize only the matching scope; independent scopes remain concurrent;
- infinite queries pass the expected page parameter, stop on `null`/`undefined`, preserve
  `pages`/`pageParams`, and prevent or intentionally handle overlapping fetches;
- components rerender for properties they consume without relying on private observer details;
- SSR/router tests prove request isolation, shared client identity, loader/consumer key agreement,
  active observation, hydration, and separate invalidation owners when those seams changed.

For time-sensitive freshness, retry, polling, or garbage-collection tests, use the runner's fake
clock carefully and flush async work according to local conventions. Prefer direct invalidation or
small real durations when fake timers would obscure request scheduling.

## Sources

- [Testing guide](https://tanstack.com/query/v5/docs/framework/react/guides/testing)
- [Observer data and error flags](https://tanstack.com/query/latest/docs/framework/react/reference/useQuery)
- [Invalidation and freshness defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults)
- [Query cancellation](https://tanstack.com/query/v5/docs/framework/react/guides/query-cancellation)
- [Optimistic updates](https://tanstack.com/query/v5/docs/framework/react/guides/optimistic-updates)
- [Infinite queries](https://tanstack.com/query/v5/docs/framework/react/guides/infinite-queries)
