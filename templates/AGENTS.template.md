<!--
Template from BlackDark/agent-presets. For the agent filling it in:
- Fill <…> from the repo; delete sections that don't apply and this comment.
- Loaded every session: each line must change behaviour. Cache only what the repo can't tell
  (conventions, reasons, gotchas); leave scripts, deps and layout to package.json, mise.toml, the tree.
- Also create CLAUDE.md containing only the line `@AGENTS.md`.
- Frontend repos without `DESIGN.md`: create one from https://github.com/BlackDark/agent-presets/blob/main/templates/DESIGN.template.md when bootstrapping the repo.
-->
# <Name>

<One line: what it is and who uses it.>

## Verify

`mise run check` green before every commit. <Extra checks: `mise run e2e` after UI changes, …>
Change or remove a test only when the request changes its contract; otherwise ask before weakening, skipping, or removing it. Take expected values from the spec, not the implementation. Report skipped or partial runs as such.

CI time is a cost: after touching `.github/workflows/`, deps or the build, check the run's job timings.
New slow step → cache it (main saves, PRs restore, key on the lockfile), skip it by path, or run jobs in parallel. Pattern: https://github.com/BlackDark/agent-presets/blob/main/snippets/ci.yml

## Stack

Presets: https://github.com/BlackDark/agent-presets (aligned <YYYY-MM-DD>; read `stack/core.md` or the relevant preset when choosing a new library/pattern or when asked to align with presets — bump the date after aligning; do not fetch during routine edits).
<Frontend only: read `DESIGN.md` before UI work.>
Deviations: <choice: reason>.
Own code instead of a library: <none | X instead of lib: reason>.
Size budget: <none | limit: reason (headroom)>.

## Map

<Only what the tree doesn't explain: where the entry points are, which module owns what, generated dirs.>

## Every change

Same PR, only what the change touches:
- tests for the changed behaviour (<unit, E2E>)
- docs in `<docs/>` that describe it
- README when a user-visible feature changes
- `DESIGN.md` when a UI rule or pattern changes
- PR screenshots when UI changes visibly: attach before/after images (`gh pr create --attach <file>`, max 6 pairs)
- screenshots when a view shown in the README or `docs/` changes visibly: `mise run screenshots`, within the size budget (https://github.com/BlackDark/agent-presets/blob/main/stack/docs.md#screenshots)

## Code style

- Reuse first: existing repo code and components → installed deps <and registries configured in `components.json` (`shadcn/ui` | `shadcn-svelte`)> → stdlib/platform → propose an established library → own code (ask first; record under Stack). Compose existing base components for consistent styling and accessibility. Domain logic and thin glue (not replacing a library or registry component) need no proposal.
- Data in, data out: pure functions, side effects (I/O, time, randomness) at the edges and passed in.
- Expected failures are values (`Result`/error unions in TS, `Result` in Rust, `error` in Go); throw/panic for bugs only.
- Composition over inheritance: no class hierarchies. Rust traits, Go methods, framework-required classes are fine.
- Small units: split a file past ~400 lines, a function past ~60.
- Comments only for constraints the code can't show (workaround, external limit, invariant) or machine-read directives (lint ignores, `# renovate:`, conventional doc comments); never restate what the code does.
- Refactors keep behaviour and land in their own commit.

## Stewardship

You own the codebase's health, not only the task: leave every touched area (functions, blocks, and docs your change edits) cleaner than you found it.
- Small fixes in the touched area (dead code, stale comment or doc, missing test, unclear name): fix them in their own commit in the same PR.
- Whatever your change makes obsolete (code, flags, config, docs, deps) goes in the same PR.
- Larger problems you notice: report them to the user with `file:line` and a proposal; the PR stays on topic.

## Git

- Conventional Commits. One topic per PR.
- Commit type = what users notice, not files touched (`feat` new ability, `fix` improvement, else `refactor`/`docs`/`chore`/…): it decides releases and the changelog. Users: <who, and what reaches them>. `refactor` releases: <no | yes, under Maintenance>. Rules: https://github.com/BlackDark/agent-presets/blob/main/stack/ci.md#release-types
- Merge: rebase when multiple commits are logically separate and clean (rebase onto base before merging), squash otherwise.
- GitHub PRs with CodeRabbit: wait until CodeRabbit finishes before merging, check both inline threads and review-body additional comments, and let CodeRabbit resolve every thread itself (fix valid comments, link a follow-up issue, or reply to clarify; it still replies while rate-limited). Once all threads are resolved and CodeRabbit is rate-limited, ask the user whether to dismiss its blocking review or wait for a fresh review.
- PR already merged → branch anew from `origin/main`, open a new PR.
- <Force-push: `--force-with-lease` on own branches only / never.>

## Boundaries

- `sudo`, system packages, global installs: the user runs them; ask with what and why.
- No `.github/FUNDING.yml`: ask, then copy https://github.com/BlackDark/agent-presets/blob/main/templates/FUNDING.yml
- Running user processes stay up; test on other ports.
- Language: code, comments, docs, commits in English; UI in <languages>.

## Gotchas

<Non-obvious traps a fresh session hits: devices, accounts, test data, flaky services, env vars.>
