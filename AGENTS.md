# agent-presets

Reference material agents read by URL: stack defaults, repo templates, CI snippets, skills. Nothing here gets installed.

## Writing

- Files read by agents (`stack/`, `templates/`, `snippets/` comments, `skills/`): follow [skills/write-for-agents/SKILL.md](skills/write-for-agents/SKILL.md). Terse, one fact per place.
- `README.md` is for humans: short, well written, every file listed there exists.
- English only. No references to other people's projects (except the credit in README) or private repos.

## Changes

- Leave touched files cleaner than you found them: stale facts, broken pointers, outdated versions get fixed in their own commit; larger issues go to the user.
- Stack change: edit the one `stack/*.md` that owns it, bump "Reviewed <date>" in `stack/core.md`, mention the reason in the commit.
- New or renamed file: update the map in `README.md` and any pointer to it.
- Snippets and the Renovate template stay valid: the `CI` workflow is green.
- Commit type: this repo's users are the agents and repos that consume it. Changes to `stack/`, `templates/`, `snippets/`, `skills/` or the reusable `lint.yml` are `feat`/`fix`; `docs` is for text about this repo (`README.md`, `AGENTS.md`, `docs/`).
- Conventional Commits. Merge: rebase when multiple commits are logically separate and clean (rebase onto base before merging), squash otherwise.
- GitHub PRs with CodeRabbit: wait until CodeRabbit finishes before merging, check both inline threads and review-body additional comments, and let CodeRabbit resolve every thread itself (fix valid comments, link a follow-up issue, or reply to clarify; it still replies while rate-limited). Once all threads are resolved and CodeRabbit is rate-limited, ask the user whether to dismiss its blocking review or wait for a fresh review.

## Agent skills

### Issue tracker

GitHub Issues (`BlackDark/agent-presets`) via `gh`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: root `GLOSSARY.md` + `docs/adr/`. See `docs/agents/domain.md`.
