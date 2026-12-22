# Tech stack: shared types and API contracts

- Go structs → TS types, one repo, plain JSON: **tygo** (via mise).
- Go API as a contract: OpenAPI first, **oapi-codegen** (Go) + **Orval** (client, Zod schemas, TanStack Query options). Setup, examples, gotchas → [orval.md](orval.md).
- Rust structs → TS types: **ts-rs**; **specta** when functions are exported too.
- Rust API as a contract: OpenAPI from code (`utoipa`) + **Orval**, same setup.
- Tauri commands: **tauri-specta**, exact version pinned (RC **(watch)**).
- TS on both sides: shared Zod schema package, no codegen.

Rules:
- Existing Hey API repos stay **(watch)**. Hey API 0.99 and `openapi-typescript` 7 crash on TypeScript 7: run the generator in its own workspace package (`tools/codegen`) with `typescript` 6 (Hey API) or 5 (`openapi-typescript`, peer range `^5.x`); the app can then use 7.
- One source of truth per type; the other side is generated.
- Generated output is committed or built in CI, with a "regenerate, fail on diff" step.
- Generated types don't validate at runtime: parse responses with Zod. Exception: client and server in one repo, generated from the same spec, with the fail-on-diff step, shipped as one unit (one binary or image serves both), and the server rejects requests from another build (client sends its build version, server answers 409, the UI reloads), so an open tab never parses a newer server's responses; record it in `AGENTS.md`. Otherwise keep parsing.
