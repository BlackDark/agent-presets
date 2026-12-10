# Tech stack: docs, README, screenshots

Read when writing or restructuring a README, `docs/`, a docs site, or screenshots. Skeletons: [README](../templates/README.template.md), [CONTRIBUTING](../templates/CONTRIBUTING.template.md).

## Level

Pick the lowest level that fits:
1. README only: libraries, CLIs, presets; all docs fit the README shape below.
2. README + `docs/*.md`: anything more, readers are on GitHub.
3. README + site from the same `docs/`: users who aren't developers (self-hosted apps, desktop, extensions) or more than ~8 docs pages. Threshold under review (2027-01).

`docs/` is plain GitHub Markdown with relative links, so level 2 → 3 adds a build, not a rewrite. Site-only syntax (admonitions, tabs) must still read fine on GitHub.

## Layout

```
docs/index.md          # start page; site home
docs/install.md        # every install option, verification, from source
docs/features.md       # full feature list
docs/configuration.md
docs/faq.md
docs/assets/           # screenshots only
CONTRIBUTING.md        # dev setup, tests, `mise run check`
CHANGELOG.md           # release-please
```

Create a file when its content exists; split into `docs/<topic>/` past ~10 pages. ADRs, glossary and backlog stay in `docs/` and are never linked from the README.

## README shape

Soft target ~100 lines; past it, cut to this shape. No CI check.
- Top: H1, bold one-liner, at most 2 sentences, badges, link row (`Docs · Install · FAQ · Changelog`, only targets that exist), hero image.
- Why: problem in 2 sentences, at most 4 benefits of ~20 words. User outcomes, not internals.
- Install: one path, at most ~5 command lines; then a link to `docs/install.md` if it exists.
- Features: at most 4 groups × 4 one-line bullets; then a link to `docs/features.md` if it exists.
- Then links to `docs/faq.md` and `CONTRIBUTING.md` (those that exist), footer. Level 1: no `docs/` links.
- Plain words: no glossary terms, ADRs, architecture, test setup, backlog.

## Screenshots

Repo size matters: binaries only when they earn their bytes.
- Dark theme, one variant. Mobile shot only for mobile-first UIs, beside the desktop one.
- WebP, ~1600 px wide, quality ~80. Budget: hero ≤ 150 KB, mobile ≤ 100 KB, `docs/assets/` ≤ 500 KB total.
- Generated, never hand-made: `mise run screenshots` (Playwright; TUI: VHS `Screenshot`), converted with `cwebp -q 80`.
- Overwrite under the same name. Regenerate only when a view shown in the README or `docs/` changes visibly.
- No Git LFS: CI and fork downloads bill the owner's bandwidth, every clone needs `git-lfs`, and small files gain nothing.
- Video or GIF: never committed. A human drags an MP4 into a GitHub issue/PR comment and the README embeds the `user-attachments` URL. Use only when motion is the point.

## Site

- **Zensical** on GitHub Pages, version pinned in `mise.toml` **(watch)**: pre-1.0. Reads `mkdocs.yml` and `docs/`.
- Deploy from CI on pushes to main; PRs build without deploying.
