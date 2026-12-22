// OpenAPI → typed client, Zod schemas, TanStack Query options (from BlackDark/agent-presets).
// Copy next to package.json; copy orval-http.ts to src/lib/http.ts. Generate with `pnpm orval`.
import { defineConfig } from "orval";

export default defineConfig({
  api: {
    input: "./openapi.json",
    output: {
      target: "src/api/gen/api.ts",
      schemas: { path: "src/api/gen/model", type: "zod" },
      client: "react-query", // "svelte-query"; "fetch" without TanStack Query
      httpClient: "fetch",
      clean: true, // empties the output directory: keep hand-written files out of it
      urlEncodeParameters: true, // off by default: an id with "/" or "?" would change the path
      override: {
        mutator: { path: "src/lib/http.ts", name: "http" },
        // Both are needed: with a mutator, runtimeValidation alone validates nothing, without a warning.
        // Not validated even so: responses that are a plain string, number, boolean or an array of them.
        includeSchemaInArguments: true,
        fetch: { runtimeValidation: true, includeHttpResponseReturnType: false },
        // Keys ["getItem", id]: invalidate every getItem with ["getItem"]. The default is one URL string.
        query: { useOperationIdAsQueryKey: true },
      },
    },
  },
});
