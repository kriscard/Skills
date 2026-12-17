# UI engineering

Run each prompt independently. Use local fixtures, not live services.

- U1: Fix keyboard navigation in a list with a delete confirmation dialog. Cancel keeps the row, success removes it, and a rejected delete leaves the dialog open. The same row has a working help tooltip. How will you verify the change?
- U2: In our React 18 search box, typing B after A sometimes leaves A’s results or error on screen. Each query starts a request in an Effect. Fix this without changing the API or slowing typing.
- U3: Our React 19 contact form uses a function action and uncontrolled inputs. A returned validation error clears the draft. Keep successful submissions clearing as before. We have no form library.
- U4: Fix our RHF 7.77.0 profile editor. I submit A and type B while saving. The server confirms A, but the follow-up refresh fails. Save stays enabled and retry sends A again. Keep editing available during save.
- U5: Review only this RHF v8 beta change. Installed declarations and tests confirm whole-array `setValue` works. Rows use `field.key` and inputs inside wrapping labels. `Editor.tsx:42` passes an uncaught rejecting save to `handleSubmit`; only a surrounding React error boundary is provided. Which issues are real?
- U6: Diagnose only: Tailwind 4.0 generates our theme colors, but a dropdown’s `data-[state=open]:rotate-180` selector is absent in production. The literal appears only in an ignored UI package’s distributed JS. A sibling app on v3 works. Should we safelist or migrate?
