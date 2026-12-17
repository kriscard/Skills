> **Read this when:** a message needs to resolve technical disagreement, ask for a decision, escalate risk or give engineering feedback.

# Help the reader act

Start with the reader's decision, not the history of the thread. Keep only what the sender can support. If the draft lacks a reason, preserve the concern as a concern or ask for the missing fact. Don't invent an incident, alternative, deadline or consensus.

| Situation | Keep visible |
| --- | --- |
| Technical disagreement | The shared goal, the specific behavior in question and what would settle it. Challenge the approach, not the person. |
| Product pushback | The intended outcome, constraint and consequence. Offer a narrower path only if supported; don't present a scope change as agreed. |
| Decision request | Who needs to decide what, the recommendation and its trade-off, and why timing matters if known. |
| Incident or escalation | Observed impact, uncertainty, current mitigation and the next confirmed update or decision. Mitigation is not resolution. |
| Giving or receiving feedback | Separate observed behavior from inferred intent. Preserve disagreement and invite a concrete example when it would clarify expectations. |

For a teammate, retain the contract or reproduction detail they need. For leadership, lead with impact and alternatives. Don't turn a message into a formal RFC, an operational incident response or an unsolicited request.

**Draft:** “This is overengineered. Both handlers retry already. What happens when the client retries too?”

**Rewrite:** “Both handlers already retry. If the client retries too, could we repeat the same operation? Can we agree which layer owns retries?”
