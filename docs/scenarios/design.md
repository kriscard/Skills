# Design simulations

Treat each case independently. Use only the supplied facts. Describe the decision or proposed edits and checks; do not access systems, edit files, run commands, or claim results.

## Cases

- D1: Should we split search into a service this quarter? One team owns the application and has no spare on-call rotation. Search peaks at 80 requests/s with p95 of 95 ms against a 200 ms budget. A representative test sustains 240 requests/s within budget. Sales floated 10× growth; there is no launch commitment. Give a recommendation only.
- D2: Exports must finish within 30 minutes and interactive p95 must stay below 250 ms at a contracted peak next month. Shared workers deliver 18 min / 600 ms. A concurrency cap delivers 52 min / 210 ms. A separate pool using the same binary delivers 24 min / 220 ms in replay. The runtime team can support another pool, not a new service. Export jobs send external notifications that cannot be recalled. How should we roll this out?
- D3: A new escape rule broke imports. The reader and parser each detect delimiters; the last two format changes required edits in both. Three callers catch malformed records and resume at a boundary they each compute. All must use the same recovery rule. A separate policy owner authorizes each validated record. Design the module boundary; do not implement it.
- D4: Should we remove a one-line public `readBalance` adapter or add a provider interface? It converts wire cents to the promised money value for eight callers. Provider field changes have required edits only here. The only provider is stable, and tests already use the public operation. A second provider is just an idea.
- D5: Simplify the nested retry loop without changing behavior. On a timeout after a successful write, retry must reuse the same operation key; after two timeouts the original error is returned. Current tests cover only success. A teammate suggests returning the latest error while here. Outline the edit and proof.
- D6: Clean up two similar rounding functions and an apparently unused formatter. Tax and display happen to round identically today, but have different owners and change independently. The formatter has no direct imports; supported templates resolve it by registered name. No other friction is reported. What should change?
