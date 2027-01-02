<div align="center">

# agent-presets

**Starting points for coding agents: a curated tech stack, repo templates, CI snippets and writing rules, all in one place to link to.**<br>
Point the agent here instead of re-explaining preferences in every repo.

[![CI](https://github.com/BlackDark/agent-presets/actions/workflows/ci.yml/badge.svg)](https://github.com/BlackDark/agent-presets/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BlackDark/agent-presets)](https://github.com/BlackDark/agent-presets/releases/latest)
[![License](https://img.shields.io/github/license/BlackDark/agent-presets)](LICENSE)

</div>

## Why

Agents need the same preferences in every repo, and re-pasting them costs time and tokens. Files here are written terse for agents; this README is the entry point for humans.

- **One link**: the agent reads only the stack, template or snippet its task needs.
- **One verify command**: every repo answers to `mise run check`, for humans, agents and CI alike.
- **Pinned and repo-local**: tools come from `mise.toml`, `rust-toolchain.toml` and `devDependencies`, never global installs; Renovate bumps them.
- **Defaults, not dogma**: deviations are fine when the reason is written into the project's `AGENTS.md`.

## Use it

Paste into an agent session in the target repo:

```text
Read https://github.com/BlackDark/agent-presets/blob/main/templates/AGENTS.template.md
and create AGENTS.md for this repository.
```

```text
Use the stack in https://github.com/BlackDark/agent-presets/blob/main/stack/core.md
for this new project.
```

```text
Copy snippets/ci.yml from BlackDark/agent-presets and adapt it to this repo.
```

## What's inside

Details live in each file, not here.

**[`stack/`](stack/)**: tech choices. Start at [`core.md`](stack/core.md), which links the rest:
[`ci`](stack/ci.md) · [`docs`](stack/docs.md) · [`contracts`](stack/contracts.md) · [`orval`](stack/orval.md) · [`embedded-ui`](stack/embedded-ui.md) · [`embedded-rust`](stack/embedded-rust.md) · [`size-budget`](stack/size-budget.md) · [`svelte`](stack/svelte.md) · [`auth`](stack/auth.md) · [`desktop`](stack/desktop.md) · [`browser-extension`](stack/browser-extension.md) · [`vscode-extension`](stack/vscode-extension.md) · [`watch`](stack/watch.md)

**[`templates/`](templates/)**: files to create in a repo.
- [`AGENTS.template.md`](templates/AGENTS.template.md): agent instructions, with `CLAUDE.md` → `@AGENTS.md`
- [`DESIGN.template.md`](templates/DESIGN.template.md): UI design contract for repos with a frontend
- [`README.template.md`](templates/README.template.md), [`CONTRIBUTING.template.md`](templates/CONTRIBUTING.template.md): human docs
- [`SECURITY.template.md`](templates/SECURITY.template.md): security policy for public repos
- [`renovate.template.json5`](templates/renovate.template.json5): dependency updates
- [`FUNDING.yml`](templates/FUNDING.yml): Ko-fi and GitHub Sponsors
- [`code-review.prompt.md`](templates/code-review.prompt.md): prompt for a scenario-backed code review
- [`mkdocs.yml`](templates/mkdocs.yml) + [`requirements-docs.txt`](templates/requirements-docs.txt): docs site at level 3, Zensical default
- [`starlight-website/`](templates/starlight-website/README.md): Starlight starter when i18n, brand pages or no-Python CI matter; builds `docs/` in place

**[`snippets/`](snippets/)**: files to copy and adapt.
- [`ci.yml`](snippets/ci.yml): the CI for every repo, one `check` gate
- [`release-please.yml`](snippets/release-please.yml) + [config](snippets/release-please-config.json) + [manifest](snippets/release-please-manifest.json): Conventional Commits → releases
- [`docker-release.yml`](snippets/docker-release.yml): multi-arch image on GHCR
- [`codeql.yml`](snippets/codeql.yml): opt-in CodeQL for public repos
- [`orval.config.ts`](snippets/orval.config.ts) + [`orval-http.ts`](snippets/orval-http.ts): validated TypeScript client from OpenAPI
- [`docs-pages.yml`](snippets/docs-pages.yml): docs-site build and deploy jobs for `ci.yml` (PRs build, main deploys to Pages)
- [`mise.toml`](snippets/mise.toml), [`rust-toolchain.toml`](snippets/rust-toolchain.toml): pinned tools
- [`lint.yml`](.github/workflows/lint.yml): reusable lint workflow, called from `ci.yml`

**[`skills/`](skills/)**: [`write-for-agents`](skills/write-for-agents/SKILL.md): how to write agent text that stays small and predictable.

---

<p align="center">
<a href="https://github.com/BlackDark/agent-presets/issues/new">Report a bug</a> · License: <a href="LICENSE">MIT</a><br>
<sub>Inspired by <a href="https://github.com/firsttris/workflows">firsttris/workflows</a>.</sub>
</p>
