# Tech stack: gates, watch list, alignment

Report findings to the user; the stack changes only on their decision.

## Solid gate

New projects (general and embedded UI) use Solid only when every box is checked. Existing Solid 1.x code stays. Checked 2026-12-22.

- [x] `solid-js@2` stable (2.0.0, 2026-11-17)
- [x] Headless primitives stable on Solid 2: Kobalte 2 (2.0.0, 2026-11-28); UI SDK (`@ui-sdk/solid`) is still beta
- [ ] A shadcn-style Solid port on Solid 2: Solid UI v2 targets Solid 2 and dropped its beta note, but builds on UI SDK (beta)
- [ ] `@solidjs/router` 2 stable (2.0.1); icons: `@lucide/solid` peers Solid 2 (`lucide-solid` stays on Solid 1); Solid Testing Library 1.0 is RC (branch `next`)
- [ ] TanStack Query, Form, Table on Solid 2: Query 6 is RC (branch `solid-query-v6-pre`); Form v2 ([form#2464](https://github.com/TanStack/form/pull/2464)) and Table v10 ([table#6648](https://github.com/TanStack/table/pull/6648)) are open PRs
- [ ] Full-stack only: TanStack Router/Start 2 (Solid 2) is RC (branch `solid-router-v2-pre`)
- [ ] Extensions only: `@crxjs/vite-plugin` + `@solidjs/vite-plugin` 3 (Solid 2, renamed from `vite-plugin-solid`) build a working extension

## Watch list

| Item | Check | Report when |
|---|---|---|
| UI SDK, base of Solid UI v2 | `npm view @ui-sdk/solid dist-tags` | `latest` is not a prerelease |
| Solid libraries | `npm view <pkg> peerDependencies` for `@tanstack/solid-{query,form,table,router}`, `@solidjs/testing-library` | `latest` peers `solid-js@^2` |
| Drizzle 1.0 | `npm view drizzle-orm dist-tags` | `latest` is 1.x (upgrade on a branch; migration layout changes) |
| tauri-specta | `cargo search tauri-specta` | non-RC 2.x |
| Zensical | release notes | parity with Material for MkDocs (maintenance ends 2027-05-05), or 1.0 |
| Docs site threshold ([docs.md](docs.md#level)) | review with the user | 2027-01-10 |
| Oxfmt | `npm view oxfmt dist-tags` | stable 1.x |
| Vite+ | VoidZero release notes | proven as one toolchain for Vite, Vitest, Oxlint, Oxfmt |
| Biome type-aware | release notes | `noFloatingPromises` leaves nursery |
| uPlot | `npm view uplot time` | no release since 2025-03-14 hits 2 years (2027-03), or breaks on a new React/Vite major |
| class-variance-authority | `npm view class-variance-authority dist-tags` | 1.0 stable, or shadcn stops generating it |
| Hey API (existing repos) | [hey-api#4235](https://github.com/hey-api/hey-api/issues/4235), [#4507](https://github.com/hey-api/hey-api/issues/4507); `npm view @hey-api/openapi-ts time` | a release after 0.99.0 (2026-09-30) runs on TypeScript 7.1 → drop the separate codegen package; none by 2027-06 → propose migrating to Orval |
| openapi-typescript (existing repos) | [PR #2867](https://github.com/openapi-ts/openapi-typescript/pull/2867) | released; the project is in maintenance mode, so propose Orval when touching the client |
| svelte-check on TypeScript 7.1 | [release notes](https://github.com/sveltejs/language-tools/releases) | no longer marked experimental |
| Hono `defineHandler` | Hono release notes (`hono/handler`) | leaves experimental (Standard Schema validation, can replace `@hono/zod-validator`) |

## Alignment

Apply only while touching that part anyway:

- ESLint/Prettier → Biome; delete their configs.
- Own CSS → Tailwind on UI rework.
- Large chart library → uPlot or own SVG.
- Own fetch/poll/refresh state → TanStack Query. Own component where the shadcn registry has one → registry component.
- Size limit without a recorded reason → ask for the headroom ([size-budget.md](size-budget.md)).
- npm → pnpm (VS Code extensions may stay).
- Plain TS/esbuild extension → React + Vite + `@crxjs/vite-plugin`.
- VS Code extension built by `tsc` only → Vite bundle.
- Auth.js/NextAuth → Better Auth. Zod 3 → 4. Hono 4 → 5 ([migration guide](https://github.com/honojs/hono/blob/main/docs/MIGRATION.md): move `hono/*` runtime adapters to `@hono/*`, except `hono/cloudflare-pages` which is removed in favour of Cloudflare Workers with static assets; v4 security fixes end 2027-04).
- Material for MkDocs → Zensical before 2027-05-05.
- `.nvmrc`, `.tool-versions`, Volta, manual installs → `mise.toml`; Rust stays on rustup.
- release-please config with visible `docs`/`refactor`/`deps` or without `revert` → ask, then adjust ([ci.md](ci.md#release-types)).
- release-please config without `include-commit-authors` → add it, needs release-please-action v5.0.3 or later, older ones ignore it ([ci.md](ci.md#release-types)).
- `ci.yml` without draft skip/concurrency, or a separate `lint.yml` with its own gate → [snippets/ci.yml](../snippets/ci.yml) (one workflow, one `check` gate).
