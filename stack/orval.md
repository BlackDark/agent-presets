# Tech stack: Orval client

TypeScript client from OpenAPI. Reviewed 2026-12 with Orval 8.55.

Setup: copy [orval.config.ts](../snippets/orval.config.ts) and [orval-http.ts](../snippets/orval-http.ts) (→ `src/lib/http.ts`); the config comments say which options fail silently when removed. Done when this test passes; it catches lost validation after an Orval upgrade:

```ts
test("rejects a response that does not match the schema", async () => {
  vi.stubGlobal("fetch", async () => Response.json({ unexpected: 1 }));
  await expect(getItem("1")).rejects.toThrow();
});
```

## Install

- pnpm blocks esbuild's install script; Orval runs without it. `pnpm-workspace.yaml`: `allowBuilds: { esbuild: false }`.
- `pnpm add` of a release younger than a day writes `minimumReleaseAgeExclude` entries: pin the previous version instead.
- SvelteKit: run `svelte-kit sync` before `orval`; it crashes while `$app/tsconfig` is missing.

## Use

Arguments are positional: path parameters, body, query. Mutations take path parameters by name and the body as `data`.

```ts
const item = useQuery(getGetItemQueryOptions(id));
const save = useMutation({
  ...getUpdateItemMutationOptions(),
  onSuccess: () => invalidate("getItem"), // every id; one: getGetItemQueryKey(id)
});
save.mutate({ id, data: { name } });
```

A misspelled key matches nothing, without an error. Typed helper, accepts only operations with a query:

```ts
type Api = typeof import("./api/gen/api");
type QueryId = { [K in keyof Api]: `get${Capitalize<K>}QueryKey` extends keyof Api ? K : never }[keyof Api];

export const invalidate = (...ids: QueryId[]) =>
  Promise.all(ids.map((id) => queryClient.invalidateQueries({ queryKey: [id] })));
```

## Validation gaps

- A plain string, number, boolean or list of them gets no schema. Pass one: `getGetTagsQueryOptions({ request: { schema: z.array(z.string()) } })`. To find them: `http<` calls without `schema:` in the generated file.
- `int64` is validated as a safe integer: values beyond ±2^53 are rejected. Send larger ones as strings.

## CSRF, expired session

Orval has no client object or interceptors; `http.ts` does it. Replace its `fetch` line:

```ts
const headers = new Headers(init.headers);
if (init.method !== "GET") headers.set("X-CSRF-Token", csrfToken());
const res = await fetch(url, { credentials: "same-origin", ...init, headers });
if (res.status === 401 && !url.startsWith("/api/auth/")) onSessionExpired();
```

## Uploads

Huma's `contentEncoding: binary` types a file field as `string`. In `orval.config.ts`, `input: { target: "./openapi.json", override: { transformer: binaryUploads } }`:

```ts
const binaryUploads = (spec: OpenApiDocument): OpenApiDocument =>
  JSON.parse(JSON.stringify(spec), (_key, value) => {
    if (value?.format === "binary") delete value.contentEncoding; // now Blob | File
    return value;
  });
```

## Server-sent events

The generated stream drops the event name. Named events: `eventsource-parser` on the generated URL.

```ts
const res = await fetch(getGetEventsUrl(), { credentials: "same-origin", signal });
if (!res.ok || !res.body) throw new Error(`Events: HTTP ${res.status}`);
const reader = res.body
  .pipeThrough(new TextDecoderStream())
  .pipeThrough(new EventSourceParserStream()) // from "eventsource-parser/stream"
  .getReader();
for (let next = await reader.read(); !next.done; next = await reader.read()) {
  onEvent(next.value.event ?? "message", JSON.parse(next.value.data));
}
```

## Migrating from Hey API

- `[{ _id: "getItem" }]` query keys → `["getItem"]`. Old keys still type-check but match nothing: refreshes stop silently.
- Code built on `{ data, error, response }` keeps it: `mutator: { …, inferred: true }` and a wrapper that returns that shape.
- Function and type names keep the spec's casing (`getLEDs`, not `getLeds`); fixed-length arrays become `T[]`.
