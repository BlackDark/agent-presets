<!--
Template from BlackDark/agent-presets. For the agent filling it in:
- Fill <…> from the repo; drop lines that don't apply; delete every comment.
- Humans read this: what a contributor needs beyond the README. Commands, not prose.
-->
# Contributing

Requires [mise](https://mise.jdx.dev)<, Docker>. Repo conventions and CI presets: [agent-presets](https://github.com/BlackDark/agent-presets).

```bash
git clone https://github.com/BlackDark/<repo> && cd <repo>
mise install && <install deps>
<start dev server>
mise run check
```

<Extra tasks: `mise run e2e`, `mise run screenshots`, slow suites and when to run them.>

## Pull requests

- `mise run check` green before you push.
- Conventional Commits; one topic per PR.
- UI change visible in the README or `docs/`: `mise run screenshots` in the same PR.
