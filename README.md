# Skills

Portable agent skills for product engineering, software development, Obsidian, writing, productivity, dotfiles, and learning. Use an individual skill directly or ask `kstack` to coordinate the workflow.

## Install

Install the published collection globally with the Skills CLI. A local candidate is not available from GitHub until published. If you already use Kriscard Stack, [check compatibility and rollback](docs/product-engineering.md) before changing your installation.

```bash
npx skills@latest add kriscard/Skills -g
```

Update installed skills later with:

```bash
npx skills@latest update -g
```

## Quick start

Start a new agent session and make a request that matches a skill. For example:

```text
Review this React component for rendering bugs.
```

Skill discovery and command syntax depend on the host. If you know the job, request the owner directly, such as `debug` or `code-review`. For an open decision, try:

> Use kstack to investigate why customers retry checkout. Separate observed failures from assumptions. Recommend the smallest useful experiment. Do not edit or delegate.

For independent work, state the boundaries:

> Use orchestrate to plan a read-only investigation of request ownership and billing. Identify dependencies and verification gaps. Do not launch workers yet.

## Review skill migration

`code-review` replaces the former `review` and `pr-review` skills. Update callers to use
`code-review` and select its matching playbook. Repository deletion does not itself remove
previously installed skills: retire old registrations through the host's supported skill
management workflow. If another collection already supplies `code-review`, choose one owner
before installing this version rather than silently overwriting it.

## Skill catalog

### Product engineering

| Skill | Use it to |
| --- | --- |
| [kstack](skills/product-engineering/kstack/SKILL.md) | Choose one workflow owner and decide what would prove the outcome. |
| [orchestrate](skills/product-engineering/orchestrate/SKILL.md) | Coordinate authorized independent work, bound delegation and recover interrupted assignments. |
| [propose-principles](skills/product-engineering/propose-principles/SKILL.md) | Turn demonstrated lessons into reviewable proposals without automatically changing skills or personal notes. |

These skills use the host's tools and authentication. No separate Kstack package is required. See [workflow examples and migration checks](docs/product-engineering.md).

### Development

| Skill | Description |
| --- | --- |
| `analyze-repo` | Audits a full repository and produces a visual architecture and technical-debt report |
| `architect` | Guides system and module design decisions, trade-offs, and ADRs |
| `commit` | Creates safe conventional commits and optionally pushes them after approval |
| `create-verification-skill` | Designs reusable, scoped project verification through real application boundaries |
| `create-pr` | Prepares, opens, updates, and recovers GitHub PRs with repository-aware descriptions, verified targets, and explicit publication authority |
| `debug` | Diagnoses failures, helps triage live incidents, and drafts incident retrospectives |
| `frontend` | Builds and reviews browser contracts, accessibility, security and product journeys |
| `code-review` | Reviews PR, branch, working-tree, or selected code with evidence-based risk, standards, spec, and design checks; coordinates authorized repair and verification loops |
| `codebase-design` | Evaluates module depth, seams, ownership and caller burden |
| `msw` | Models network contracts and isolates request handlers in tests |
| `playwright` | Authors and diagnoses browser tests with Playwright Test |
| `react` | Guides component architecture, rendering, state ownership and effects |
| `react-hook-form` | Builds and modifies React Hook Form forms |
| `react-hook-form-audit` | Audits React Hook Form code for correctness, accessibility, and performance |
| `refactor` | Improves code structure while preserving behavior and public APIs |
| `research` | Verifies technical claims and investigates engineering decisions or practices |
| `resolving-merge-conflicts` | Reconciles both sides' intent in active merges and rebases |
| `implement` | Executes approved specs or bounded ticket work through feature, bug-fix, refactor, and migration playbooks using applicable specialist skills |
| `spec` | Builds separately reviewed requirements, technical design, and an executable plan, then records approval and stops before implementation |
| `tailwind` | Checks installed CSS capabilities, utilities, source detection and build output |
| `tanstack-query` | Implements, debugs, and reviews modern TanStack Query resource, cache, mutation, and framework-integration behavior |
| `test` | Builds behavior-focused tests, selects credible boundaries, and records executable evidence across test runners |
| `typescript` | Reviews language contracts, runtime boundaries, inference and compiler behavior |
| `zod` | Implements, reviews, and debugs practical Zod 4 boundaries, conversions, errors, and artifacts |

### Obsidian

| Skill | Description |
| --- | --- |
| `atomic-note-to-moc` | Classifies an atomic note into Base-backed MOCs and suggests meaningful cross-links |
| `close-day` | Reviews today's log and available Granola meetings, proposes Atomic Notes, and suggests next-day actions |
| `create-note` | Creates Inbox captures, human-owned Atomic Note drafts, or approved reusable Knowledge |
| `goals` | Creates or revises monthly, quarterly, and yearly objectives |
| `import-meetings` | Imports date-prefixed Granola meeting snapshots while preserving their titles and content |
| `ingest` | Synthesizes sources into the LLM Wiki and offers a personal Atomic Note draft |
| `memory-recall` | Finds prior knowledge, decisions, and connections across the vault |
| `process-inbox` | Triages Inbox notes into PARA destinations with approval |
| `project` | Keeps project goals, decisions, questions, thoughts, and lessons in a thinking notebook |
| `save-session` | Saves dated session recaps with outcomes, decisions, examples, and deferred work |
| `vault` | Loads live vault schema, ownership, and safe-operation context |
| `vault-audit` | Audits hybrid PARA/Atomic Note organization, linked knowledge, journals, metadata, and statistics |
| `weekly-review` | Summarizes a completed week into findings, atomic-note candidates, and outstanding actions |

### Writing

| Skill | Description |
| --- | --- |
| `blog` | Writes and revises developer-facing posts around one sharp insight |
| `docs` | Creates READMEs, API docs, architecture docs, RFCs, design docs, and ADRs |
| `talk` | Builds technical CFP submissions, talk outlines, and slide flows |
| `tweet-today` | Finds a shareable moment or drafts a post, reply, or follow-up from concrete evidence |

### Productivity

| Skill | Description |
| --- | --- |
| `career` | Prepares career decisions, development conversations and evidence-based promotion cases |
| [`catch-up`](skills/productivity/catch-up/SKILL.md) | Recovers current work, stale assumptions and decisions needing attention without resuming execution |
| `check-communication` | Reviews messages for clarity, tone, framing, and next steps |
| `deslopify` | Removes AI-sounding filler from prose and code diffs |
| `standup` | Drafts a team update from Git or supplied evidence, including non-code work and dependencies |
| [`task-brief`](skills/productivity/task-brief/SKILL.md) | Turns rough requests into precise assignments with an observable check, without executing them |

### Dotfiles

| Skill | Description |
| --- | --- |
| `audit` | Audits dotfiles for security, startup, symlink, and tooling issues |
| `neovim` | Maintains and diagnoses a lazy.nvim-based Neovim configuration |
| `shell-env` | Edits Stow-managed shell, terminal, Git, tmux, and window-manager config |

### Learning

| Skill | Description |
| --- | --- |
| `teach` | Builds a persistent, researched teaching workspace with interactive HTML lessons |
| `til` | Saves demonstrated learning as a durable Obsidian TIL note |

## Repository structure

```text
skills/<category>/<name>/
├── SKILL.md
└── references/        # Optional, loaded only when needed
```

Every skill has a `SKILL.md` with frontmatter and instructions. Larger skills use `references/` for progressive disclosure.

## Local development

Requires Node.js 18 or newer and pnpm 9 or newer.

```bash
pnpm install
pnpm run validate
```

To add a skill:

1. Create `skills/<category>/<name>/SKILL.md`.
2. Add optional detail under `skills/<category>/<name>/references/`.
3. Run `pnpm run validate` to check structure, frontmatter, and references.

For behavioral and routing checks, use the [engineering scenarios](docs/scenarios/README.md). Keep reviewer keys separate from the prompts. Structural validation does not execute agent scenarios.

## License

MIT
