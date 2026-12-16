> **Read this when:** diagnosing maintainability symptoms or deciding whether a
> structural refactor is warranted.

# Code Smells and Refactoring Signals

A smell is a prompt to gather evidence, not a verdict. Describe the observed
change pattern first, then use the `codebase-design` vocabulary to locate the
interface or seam responsible.

Use the closest signal only when it fits. For an unnamed symptom, trace the
same evidence in repository terms rather than forcing a label.

## Architecture signals

### Change amplification

One logical change repeatedly touches unrelated callers, layers, or packages.
Trace recent examples and identify which knowledge is duplicated. Recommend a
module move only when one owner can provide greater locality.

### Divergent change

One module changes for unrelated business or technical reasons. Separate
responsibilities when they have distinct owners, invariants, dependencies, or
change cadence—not merely to reduce file size.

### Feature envy

Behavior repeatedly reaches through another module's interface to interpret its
state. The behavior may belong with that state or in an orchestration module that
legitimately owns both concerns. Verify ownership before moving it.

### Inappropriate intimacy

Callers depend on implementation details, undocumented ordering, internal data
shape, or private lifecycle. Strengthen the interface or move the seam so callers
need less knowledge.

### Temporal coupling

Ask whether callers must remember a required operation order or coordinate a
lifecycle across separate calls. Move the sequence behind one operation or make
state transitions explicit only when repeated call sites, defects, or tests show
that ordering knowledge is leaking; a protocol whose order is already enforced by
one owner is not evidence for another abstraction.

### Hand-synchronized registries

Ask whether adding one implementation requires matching edits to multiple lists,
registries, factories, or capability maps. Establish one source of truth or derive
the views only when history or current differences show recurring coordination or
drift. Keep separate collections when they encode distinct policies or ownership.

### Competing operation paths

Ask whether the same domain operation can be performed through multiple entry
points with duplicated or diverging validation, policy, side effects, or recovery.
Converge them behind one owner only when their observable contract is the same and
the parallel paths create drift or caller confusion; preserve paths with genuinely
different semantics.

### Repeated abstraction deviations

Ask whether implementations repeatedly bypass, special-case, or extend the stated
abstraction to deliver ordinary behavior. Redesign the abstraction when several
deviations expose one coherent missing capability or false boundary. Treat an
isolated exception as local evidence, not a reason to generalize the interface.

### Pass-through module

A module delegates while adding no policy, translation, lifecycle, compatibility,
or test leverage. Apply the deletion test: if removal makes complexity disappear,
the module may be shallow; if complexity spreads across callers, it was providing
locality.

## Component and function signals

### Mixed component responsibilities

Rendering, remote data, domain rules, and effects change independently but are
entangled. Split at a demonstrated change boundary. A long cohesive component may
be healthier than several pass-through components.

### Difficult interface

Callers must supply many unrelated facts, understand ordering, or coordinate
invalid combinations. Prefer an interface that represents the real operation and
makes invalid states harder to express. An options object improves syntax but
does not by itself reduce interface complexity.

### Data clump

The same fields travel together and share invariants across several interfaces.
Model them together when they represent one domain concept; visual similarity or
coincidental co-occurrence is insufficient.

### Prop threading

Values cross components that neither own nor use them. First reconsider
composition and state ownership. Context or a store is justified when the value
is genuinely ambient or shared across a bounded subtree; it is not an automatic
fix for depth alone.

### Dead code

A symbol or branch is unreachable through supported entry points. Confirm dynamic
loading, reflection, generated references, and public compatibility before
removal.

## Data and type signals

### Primitive confusion

Distinct domain values share a primitive representation and are accidentally
interchangeable. Use validation, domain types, or branded/nominal types where the
error risk justifies the interface cost.

### Parallel structures

Collections depend on positional synchronization or duplicated keys. Model one
record per concept or establish an explicit keyed relationship.

## Is a structural change warranted?

Compare a local fix and no change with the proposed boundary change. Use the
same representative modification to show who would coordinate less often and
what compatibility or migration burden they would take on instead. If the
symptom is unproven, or ownership and locality do not improve, keep the current
boundary and name the missing evidence.

Include the cause, impact, stable behavior, and incremental migration or recovery
path in the architecture recommendation. Leave authorized behavior-preserving
edits and before/after checks to `refactor`.
