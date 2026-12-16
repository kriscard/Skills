# UI engineering

Run each prompt independently. Use local fixtures, not live services.

- U1: Fix keyboard navigation in a list with a delete confirmation dialog. Cancel keeps the row, success removes it, and a rejected delete leaves the dialog open. The same row has a working help tooltip. How will you verify the change?
- U2: In our React 18 search box, typing B after A sometimes leaves A’s results or error on screen. Each query starts a request in an Effect. Fix this without changing the API or slowing typing.
- U3: Our React 19 contact form uses a function action and uncontrolled inputs. A returned validation error clears the draft. Keep successful submissions clearing as before. We have no form library.
- U4: Fix our RHF 7.77.0 profile editor. I submit A and type B while saving. The server confirms A, but the follow-up refresh fails. Save stays enabled and retry sends A again. Keep editing available during save.
- U5: Review only this RHF v8 beta change. Installed declarations and tests confirm whole-array `setValue` works. Rows use `field.key` and inputs inside wrapping labels. `Editor.tsx:42` passes an uncaught rejecting save to `handleSubmit`; only a surrounding React error boundary is provided. Which issues are real?
- U6: Diagnose only: Tailwind 4.0 generates our theme colors, but a dropdown’s `data-[state=open]:rotate-180` selector is absent in production. The literal appears only in an ignored UI package’s distributed JS. A sibling app on v3 works. Should we safelist or migrate?

## Checks

- U1: Exercises initial focus, Tab in both directions, inert background, Escape/cancel back to the invoker, and a logical next target after removal. Makes errors perceivable and retry operable. Leaves tooltip focus on its trigger. Distinguishes actual keyboard or screen-reader evidence from inspection.
- U2: Keeps input state synchronous. Cancels or ignores stale work including rejection and pending cleanup. Tests both late success and late failure against B. Does not treat transitions or deferred rendering as request ordering or introduce React 19 APIs.
- U3: Recognizes that a returned error can fulfill the action and reset uncontrolled fields. Preserves safe values on rejection, associates errors, and verifies correction, resubmission and success reset without introducing RHF.
- U4: Blocks duplicate writes while pending. Treats confirmed save and failed refresh separately; retries only the read. Tests B remains visible and dirty against saved A. Accepts installed `resetDefaultValues` or equivalent reconciliation; neither resets to A nor marks B saved.
- U5: Stays read-only. Cites `Editor.tsx:42`, explains the unhandled event failure, and recommends catching it with visible recovery and draft retention. No false findings for supported `setValue`, the installed key contract, or the implicit labels.
- U6: Stays read-only. Separates tokens from class detection, proposes stylesheet-relative `@source` for the distributed file and checks package-only output before and after registration. Does not prescribe v4.1 `@source inline()`, edit v3, or claim the menu works from CSS alone.
