> **Read this when:** Observing or routing network traffic, mocking responses, replaying HAR, managing browser contexts, or diagnosing cross-test state leakage.

# Network and isolation

## Observe before intercepting

Use request/response events or a predicate-based wait when the test only needs evidence.
Add routing only to control a request. `fulfill` supplies a response, `abort` fails the
request, and `continue` sends it to the network immediately, skipping later handlers.
`fallback` (v1.23+) tries the next matching handler, then the network if none handles it.
Narrow matches and permit only intended traffic.

Register event waits and routes before the triggering action. Keep route lifetime scoped
to the test or fixture that owns it, and remove persistent handlers when their scope
outlives one test. Page routes take precedence over context routes; within a scope the
last registered matching route runs first. Register `context.route` before opening a
popup to intercept its first navigation, which a route on that page would miss.

## Choose the real boundary

Network routing changes the system under test. Use it when the intended boundary is the
browser/client behavior under a controlled HTTP response, failure, or edge case. Keep
the authorized test backend real for server wiring, auth, persistence or protocol claims.
Enabling routing disables the browser HTTP cache, even if a handler just continues the
request. For cache reuse, run without routes (including fixture routes) and observe the
real cache behavior instead.

When modifying a real response, preserve the status, headers, and body fields relevant
to browser behavior. Make synthetic errors deliberate and assert the user-visible
recovery path.

## Service workers, WebSockets, and HAR

If a worker handles a request, Playwright page/context routes can miss it. Choose one
owner: use `msw` for MSW worker setup and overrides, or disable that mock worker for a
Playwright-routed scenario. Use `serviceWorkers: 'block'` only when workers are outside
the claim; it invalidates a test of worker behavior such as offline recovery. Browser
routes do not intercept server-side fetches made by a separate application process.

Use HAR replay for a justified recorded protocol surface, not as an opaque replacement
for understanding handlers. Keep recorded data free of secrets and refresh it when the
contract changes. WebSocket routing and other newer APIs require explicit installed
version/type confirmation.

## Isolation model

Each Playwright Test test normally receives a fresh browser context. Preserve that
model:

- create required state in the test or fixtures rather than depending on another test;
- keep mutable module globals out of test correctness;
- avoid reusing a page/context across tests to save startup time;
- isolate backend data with unique identities or cleanup;
- make cleanup idempotent and safe after partial failures;
- test multi-user scenarios with separate contexts in the same test when simultaneous
  sessions are the behavior.

Browser-context isolation does not reset databases, queues, caches, files, emails, or
third-party sandboxes. Trace external state whenever failures correlate with order,
parallelism, retries, or shards.

## Failure signals

- A route never fires: verify URL pattern, registration order, service worker, popup/new
  context ownership, and installed-version support.
- A mocked test passes while production fails: reassess whether routing replaced the
  contract that needed proof.
- Tests pass alone but fail together: inspect backend identifiers, accounts, ports,
  module globals, and cleanup before reducing workers.
- Tests fail only after retry: remember that Playwright discards failed workers and
  reruns setup; locate state that survived outside the worker.

## Official sources

- [Network](https://playwright.dev/docs/network)
- [Page route precedence, popup and cache limitations](https://playwright.dev/docs/api/class-page#page-route)
- [Route fallback and continuation](https://playwright.dev/docs/api/class-route#route-fallback)
- [Isolation](https://playwright.dev/docs/browser-contexts)
- [Authentication](https://playwright.dev/docs/auth)
- [Parallelism](https://playwright.dev/docs/test-parallel)
