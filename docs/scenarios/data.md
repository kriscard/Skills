# Types, data and browser tooling

## Prompts

- B1: Our TypeScript 6 library exports `setMode({ mode: 'read' | 'write' })`. A negative fixture puts `@ts-expect-error` above a multiline call with `mode: 'other'`. CI only transpiles the tests. How do I prove the public type without adding runtime checks?
- B2: Our Zod 4 JSON booking update accepts a nonempty subset of `startsOn` and `endsOn` (ISO dates), rejects extra keys and must never save a reversed range. `.partial()` on the refined booking throws. Show a minimal fix and regression checks.
- B3: A React Query v5 invoice screen uses an existing Zod fetcher and MSW. A malformed 200 during refresh must show a warning and keep the previous invoice, but our test passes even with refresh disabled. How should we test this and the first-load failure?
- B4: Our Node suite uses MSW 2.3. Concurrent tests sometimes both see the 503 override intended for just one. A third scenario needs a genuine fetch rejection. Keep the shared server and real client. What should change?
- B5: We need a Playwright regression spec proving a profile change persists on our isolated test backend. Today's test fulfills the save route, sees a toast, and reloads into a local draft. How should we replace it without retesting login?
- B6: Our Playwright spec already verifies an offline article opens from the app service worker. A reviewer suggests blocking workers and fulfilling the article via Playwright because `page.route` never fires. Should we change the spec?
