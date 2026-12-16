> **Read this when:** the project is confirmed to use React 19 or later and the task
> involves ref as a prop, `use`, action hooks, optimistic state, transitions, or form
> actions.

# React 19+ Integration

Confirm the installed React version, renderer support, framework support, and compiler
configuration before applying this reference. Use installed types and current React or
framework documentation for exact signatures.

## Migration posture

Adopt a newer API when it simplifies an active contract or removes compatibility work.
Avoid repository-wide churn merely to use a newer spelling. Preserve library support
requirements when shared packages still target older React versions.

## Refs and context

React 19 permits refs as props on function components. Expose a ref only when the caller
needs DOM or imperative access; derive wrapper props with the appropriate ref-aware
utility. Existing `forwardRef` code can remain until a deliberate migration is useful.

[`use`](https://react.dev/reference/react/use) can read Context or a stable promise in a
component or Hook, including in conditions and loops. Do not create a fresh promise on
every client render or wrap `use` in `try/catch`; use Suspense and an error boundary.

## Actions and optimistic state

- A function [`<form action>`](https://react.dev/reference/react-dom/components/form)
  resets uncontrolled fields on fulfillment, even when the result contains validation
  errors. Preserve safe draft values explicitly and test correction and resubmission.
- Pass a [`useActionState`](https://react.dev/reference/react/useActionState) dispatcher
  to `<form action>` or wrap manual dispatch in `startTransition`. For direct async
  [transitions](https://react.dev/reference/react/useTransition), wrap post-`await` updates
  in another `startTransition` when they must be non-urgent. Prevent duplicate writes
  and define optimistic rollback.

Framework Server Actions or Server Functions are transport and security boundaries owned
by the framework skill. Authentication, authorization, validation, and deployment
compatibility still require explicit verification.

## Completion criterion

A React 19+ change is complete when version and renderer support are verified, the new
API simplifies a real ownership or interaction contract, compatibility requirements are
preserved, and tests cover pending, error, and recovery behavior where applicable.
