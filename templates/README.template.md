<!--
Template from BlackDark/agent-presets. For the agent filling it in:
- Fill <…> from the repo; drop sections that don't apply and links whose target doesn't exist; delete every comment.
- Read first: https://github.com/BlackDark/agent-presets/blob/main/stack/docs.md (README shape, docs/ layout, screenshots).
- H1 + bold line say what it is in the words people search for; name platforms and what it replaces.
- Numbers in benefits where real.
- Repo settings match: description = bold line, website = docs, 5–15 topics.
-->
<div align="center">

# <Name>

**<What it is and for whom, in search words.>**<br>
<What it does for the user. What makes it different.>

[![CI](https://github.com/BlackDark/<repo>/actions/workflows/ci.yml/badge.svg)](https://github.com/BlackDark/<repo>/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BlackDark/<repo>)](https://github.com/BlackDark/<repo>/releases/latest)
[![License](https://img.shields.io/github/license/BlackDark/<repo>)](LICENSE)
<!-- At most one more row: distribution (pulls, installs) or stack (one or two). -->

[Docs](<url>) · [Install](docs/install.md) · [FAQ](docs/faq.md) · [Changelog](CHANGELOG.md)
<!-- Only links whose target exists. -->

<!-- Apps with a UI or TUI: dark, WebP, ≤ 150 KB. Mobile-first UI: add the mobile shot beside it. -->
<img src="docs/assets/hero.webp" alt="<What the screenshot shows, with keywords>" width="900">

</div>

## Why

<What people use today and where it falls short.>

- **<Benefit>**: <what it means for the user>.
- **<Benefit>**: <…>.
- **<Benefit>**: <…>.
<!-- At most 4 benefits, ~20 words each. -->

## Install

```bash
<shortest complete command: compose file, Quadlet, store link, binary download>
```

<What happens next, e.g. "Open http://localhost:8080.">. More options: [docs/install.md](docs/install.md).

## Features

<!-- At most 4 groups by user task, at most 4 one-line bullets each; bold the key term. -->

### <Group>

- **<Feature>**: <one line>.

All features: [docs/features.md](docs/features.md).

## More

- [FAQ](docs/faq.md)<!-- headings are questions people search for; answer first -->
- [Contributing](CONTRIBUTING.md): dev setup and `mise run check`. Issues and PRs are welcome.

---

<p align="center">
<a href="https://github.com/BlackDark/<repo>/issues/new">Report a bug</a> · License: <a href="LICENSE"><license></a><br>
<sub><Name> is not affiliated with <third-party names used>.</sub>
</p>
