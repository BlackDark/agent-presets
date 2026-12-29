# Starlight website starter

When to use it instead of Zensical: Site section of `stack/docs.md` in BlackDark/agent-presets.

Content stays in `docs/` as GitHub Markdown. `src/loader.ts` reads it in place; `src/plugins/` translates Python-Markdown syntax (`{ #anchor }`, `!!! note`, `<div markdown>`) and `.md` links, and gives headings the same anchors as Zensical.

1. Copy this folder to `website/` at the repo root.
2. Set the values in `src/site.ts`.
3. List the sidebar pages in `src/nav.ts`. Pages not listed are still built.
4. In `website/`: `pnpm install`, `pnpm typecheck`, `pnpm build`. Commit `pnpm-lock.yaml`.
5. Add the CI jobs from `snippets/docs-pages.yml` with the Starlight edits in its header.
6. Replace this README with what stays true for the repo, or delete it.

Adapt: locales in `astro.config.ts` (one folder per language under `docs/`; translated pages set `title` in frontmatter), favicon as `public/favicon.svg`, `customCss` and logo in the Starlight options. Mermaid is not included.

Links from `docs/` to files outside it (`../CONTRIBUTING.md`) are dead on the site: use the full GitHub URL.

With a second locale, translate every page that links to `docs/index.md`: its fallback under `/<locale>/` links to `/<locale>/index.html`, but the start page is `/<locale>.html`.
