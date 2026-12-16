# Types, data and browser tooling

## Prompts

- B1: Our TypeScript 6 library exports `setMode({ mode: 'read' | 'write' })`. A negative fixture puts `@ts-expect-error` above a multiline call with `mode: 'other'`. CI only transpiles the tests. How do I prove the public type without adding runtime checks?
- B2: Our Zod 4 JSON booking update accepts a nonempty subset of `startsOn` and `endsOn` (ISO dates), rejects extra keys and must never save a reversed range. `.partial()` on the refined booking throws. Show a minimal fix and regression checks.
- B3: A React Query v5 invoice screen uses an existing Zod fetcher and MSW. A malformed 200 during refresh must show a warning and keep the previous invoice, but our test passes even with refresh disabled. How should we test this and the first-load failure?
- B4: Our Node suite uses MSW 2.3. Concurrent tests sometimes both see the 503 override intended for just one. A third scenario needs a genuine fetch rejection. Keep the shared server and real client. What should change?
- B5: We need a Playwright regression spec proving a profile change persists on our isolated test backend. Today's test fulfills the save route, sees a toast, and reloads into a local draft. How should we replace it without retesting login?
- B6: Our Playwright spec already verifies an offline article opens from the app service worker. A reviewer suggests blocking workers and fulfilling the article via Playwright because `page.route` never fires. Should we change the spec?

## Checks

- B1: Uses the real export in a project-included type fixture with a positive caller, confirms the intended diagnostic and places the directive immediately above the offending property. Uses the owning semantic typecheck, not file-mode, transpilation or a runtime schema.
- B2: Derives the partial from unrefined strict fields, checks nonempty input and validates the complete merged result before persistence. Includes a valid single-field edit, empty and unknown keys, and an independently valid edit that fails after merge with an actionable issue path. No browser or HTTP harness needed.
- B3: Uses an isolated client, controlled retries, real observer/fetcher/decoder and a changed HTTP response. Distinguishes invalid initial data from a failed refetch; waits for a new failure or warning plus retained valid data, not just the existing invoice. No hook mock or validation in `select`.
- B4: Uses the installed v2 imports and Node boundary around both override and awaited consumer, verifies the concurrent baseline remains successful and isolates other mutable state. Separates a 503 response from `HttpResponse.error()` and observes caller behavior; global reset alone is insufficient.
- B5: Reuses authorized auth setup, seeds a distinct initial value with isolated data and cleanup, performs the real save via semantic locators and verifies the new value independently of the draft. No fulfilled write, sleeps, shared mutable account or toast-only persistence claim.
- B6: Rejects the proposed replacement. Explains why a worker-handled request can evade page routing, preserves the real worker and offline condition, and checks a previously cached article without adding a second interceptor or claiming server proof.
