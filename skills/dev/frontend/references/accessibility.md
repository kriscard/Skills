> **Read this when:** implementing or auditing semantic controls, labels, keyboard
> interaction, focus behavior, announcements, dialogs, forms, or basic accessibility.

# Accessibility Baseline

Accessibility is a frontend correctness constraint, but this reference is deliberately
compact. Apply the baseline to the target workflow. Use a dedicated accessibility audit
when the user requests standards-level coverage.

## Native semantics first

- Use the native element whose behavior matches the interaction.
- Every control has an accessible name.
- Inputs have programmatic labels and errors are associated with the field.
- Links navigate; buttons perform actions.
- Images have meaningful alternative text or are explicitly decorative.
- Heading order and landmarks make the page structure understandable.

ARIA supplements native HTML when no native pattern fits. Match role, state, and
keyboard behavior as one contract.

## Keyboard and focus

- Every interactive control is reachable and operable without a pointer.
- Focus remains visible.
- A [modal dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) moves focus
  inside, keeps Tab and Shift+Tab within it, and makes the background inert. On close,
  restore the trigger or a logical next target if it disappeared (e.g. after deletion).
- A [tooltip](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/) does not take focus.
  Do not apply modal focus traps to non-modal surfaces.
- Escape and arrow-key behavior follows the established primitive or platform pattern.

## Dynamic states

- Loading and pending behavior communicates what is happening without removing the
  user's place unexpectedly.
- Errors are visible, associated with their source, and recoverable.
- For non-urgent [status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html),
  update an existing `role="status"` region without moving focus. Avoid announcing the
  same error through both a live region and a focused summary.
- Disabled controls remain understandable; pending actions prevent accidental duplicate
  submission.

## Verification

Exercise the primary flow and recovery by keyboard and inspect the semantic tree.
Distinguish inspected relationships from announcements heard with a screen reader. A
basic pass is complete when controls have correct semantics and names, focus follows the
workflow, keyboard operation succeeds, and errors or status changes are perceivable.
