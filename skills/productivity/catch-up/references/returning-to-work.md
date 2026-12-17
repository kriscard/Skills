> **Read this when:** returning to an old branch, project or inherited implementation where the original goal or approach may be stale.

# Is the work still needed?

Recover the original problem, affected users and acceptance condition from the named record. Separate decisions from proposals and note any reversal with its reason. Credit inherited work; don't imply you performed it.

Compare the latest permitted evidence with the starting point. For a named checkout, inspect branch, HEAD, local changes and the relevant comparison against the known base. Check whether another change addressed the same users and failure mode. A local tracking ref may be stale. Don't switch branches, update refs or assume that an absent remote result means no change.

Distinguish three questions:

- **Does the need remain?** A fix for signed-in users might leave guest users affected. State the missing observation if coverage is unclear.
- **Does the approach still fit?** New requirements, callers or migrations may invalidate the old implementation without eliminating the need. A clean merge proves neither.
- **What remains trustworthy?** Match checks to the current inputs, dependency state and acceptance conditions. Mark stale results as history. If only a summary is available, attribute claims to it.

Recommend continuing, revising, setting aside, or checking one fact first. Preserve unresolved work and point to the relevant owner. Do not execute the recommendation, close a PR or revive an old grant.
