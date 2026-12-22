# Tech stack: shared types and API contracts

- Go structs → TS types, one repo, plain JSON: **tygo** (via mise).
- Go API as a contract: OpenAPI first, **oapi-codegen** (Go) + **Orval** (client, Zod schemas, TanStack Query options), set up from [orval.config.ts](../snippets/orval.config.ts) + [orval-http.ts](../snippets/orval-http.ts). No TanStack Query: same config, `client: "fetch"`.
- Rust structs → TS types: **ts-rs**; **specta** when functions are exported too.
- Rust API as a contract: OpenAPI from code (`utoipa`) + **Orval**, same setup.
- Tauri commands: **tauri-specta**, exact version pinned (RC **(watch)**).
- TS on both sides: shared Zod schema package, no codegen.

Rules:
- After an Orval upgrade, check that validating operations in the generated client still pass `schema:`; a dropped schema raises no error.
- Orval gaps:
  - Server-sent events: the generated stream drops the event name. Named events → read the response with `eventsource-parser`.
  - Uploads: `contentEncoding: binary` (Huma) becomes `string`. Remove it from `format: binary` fields with `input.override.transformer`.
  - No client object or interceptors: CSRF, 401 handling and per-call clients go into the fetch wrapper.
- Existing Hey API repos stay **(watch)**. Hey API 0.99 and `openapi-typescript` 7 crash on TypeScript 7: run the generator in its own workspace package (`tools/codegen`) with `typescript` 6 (Hey API) or 5 (`openapi-typescript`, peer range `^5.x`); the app uses 7.
- Migrating Hey API → Orval: replace `[{ _id: "getItem" }]` query keys with `["getItem"]` by hand. Old keys still type-check but match nothing, so invalidation stops silently. Code that uses `{ data, error, response }` keeps it with `mutator.inferred: true` and a wrapper that returns that shape.
- One source of truth per type; the other side is generated.
- Generated output is committed or built in CI, with a "regenerate, fail on diff" step.
- Generated types don't validate at runtime: parse responses with Zod. Exception: client and server in one repo, generated from the same spec, with the fail-on-diff step, shipped as one unit (one binary or image serves both), and the server rejects requests from another build (client sends its build version, server answers 409, the UI reloads), so an open tab never parses a newer server's responses; record it in `AGENTS.md`. Otherwise keep parsing.
