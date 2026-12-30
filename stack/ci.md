# CI, GitHub repo settings, rulesets

## Repo settings

Apply on every new repo (requires repo admin):

- **Pull requests** (`Settings → General → Pull Requests`):
  - Always suggest updating pull request branches (`allow_update_branch`)
  - Allow auto-merge (`allow_auto_merge` — needed for Renovate `platformAutomerge`; only enable with a ruleset requiring `check`)
  - Automatically delete head branches (`delete_branch_on_merge`)
- **Actions workflow permissions** (`Settings → Actions → General → Workflow permissions`):
  - Default token permissions: `read` (`default_workflow_permissions: "read"`; workflows declare write scopes explicitly)
  - Allow GitHub Actions to create and approve pull requests (`can_approve_pull_request_reviews: true` — needed for `release-please` and PR-opening workflows)
- **Sponsorships** (`Settings → General → Features → Sponsorships`):
  - UI-only (no REST API). Whenever `.github/FUNDING.yml` is present, ask the user to enable Sponsorships so the Sponsor button renders.
- **Public repos**: also enable private vulnerability reporting (see [Security](#security)).

```sh
gh api -X PATCH repos/<owner>/<repo> \
  -F allow_update_branch=true \
  -F allow_auto_merge=true \
  -F delete_branch_on_merge=true

gh api -X PUT repos/<owner>/<repo>/actions/permissions/workflow \
  -f default_workflow_permissions=read \
  -F can_approve_pull_request_reviews=true
```

## Ruleset (main)

Branch ruleset (`Settings → Rules → Rulesets`) targeting `~DEFAULT_BRANCH`, enforcement `active`:

- `deletion`: block branch deletion.
- `non_fast_forward`: block force pushes.
- `required_linear_history`: require linear history.
- `pull_request`: `required_approving_review_count: 0` (raise for team repos), `allowed_merge_methods: ["rebase", "squash"]`.
- `required_status_checks`: single check `check` from GitHub Actions (`integration_id: 15368`), `strict_required_status_checks_policy: false` (saves CI and matches `renovate-base` rebasing only on conflicts; if enabled, add `rebaseWhen: "behind-base-branch"` in `.github/renovate.json5`).
- Bypass: repository admins (`RepositoryRole` 5), so the owner can override a failing or missing check. Workflows pushing with `GITHUB_TOKEN` cannot bypass.
- A tool that merges with merge commits (e.g. a merger app with the `merge` method) needs `required_linear_history` and `allowed_merge_methods` left out.
- Private repos on personal GitHub Free lack rulesets (requires Pro/Team/Enterprise).

```sh
gh api -X POST repos/<owner>/<repo>/rulesets --input - <<'EOF'
{
  "name": "main",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "bypass_actors": [{ "actor_type": "RepositoryRole", "actor_id": 5, "bypass_mode": "always" }],
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    { "type": "required_linear_history" },
    {
      "type": "pull_request",
      "parameters": {
        "required_approving_review_count": 0,
        "dismiss_stale_reviews_on_push": false,
        "require_code_owner_review": false,
        "require_last_push_approval": false,
        "required_review_thread_resolution": false,
        "allowed_merge_methods": ["rebase", "squash"]
      }
    },
    {
      "type": "required_status_checks",
      "parameters": {
        "strict_required_status_checks_policy": false,
        "required_status_checks": [{ "context": "check", "integration_id": 15368 }]
      }
    }
  ]
}
EOF
```

## Merge queues

- Worth it for busy protected branches; costs CI runs and latency. Low volume: up-to-date branch checks instead.
- Needs repo admin and an org repo (private: Enterprise Cloud) ([docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue)).
- Before enabling: add `merge_group` to every required workflow, run all areas on merge-group commits, test a queued merge and a failing check. Merge-group jobs stay read-only, no cache writes.

## Path filters

- The required workflow runs on every PR; `check` aggregates area results (a skipped workflow reports no check).
- A skipped job satisfies a required check, so `check` proves what ran: each selected area succeeded, each output is `true`/`false`, `changes` succeeded (draft PRs therefore fail). `lint.yml` (v1.5.0+, with `actionlint` on) fails a job missing from `check`'s `needs`. A job with its own `if` (slow tests) needs its own `check` line, see the snippet.
- `git diff --no-renames -z`: renames count both sides, filenames stay whole.
- Map every input of an area: config, lockfiles, build scripts, Dockerfiles, `.dockerignore`, the workflow itself.
- Any `.github/workflows/*` change runs every area: `ci.yml` may call the others.
- Split lint per tool, not per area: workflow paths run actionlint+zizmor, Renovate config paths run only the validator. The reusable `lint.yml` takes `actionlint`/`zizmor`/`renovate` booleans (default `true`); the caller passes its `changes` outputs. `ci.yml`/`lint.yml` edits run all tools (SHA/version pins live there), non-PR runs run all areas. Its `runs-on` input (default `"ubuntu-latest"`) sets the runner for all three jobs: workflow inputs cannot be arrays, so the caller passes JSON (e.g. `'["self-hosted","Linux"]'`) and the jobs decode it with `fromJSON`; a bare comma-separated value is invalid JSON and fails parsing, while a JSON-encoded comma string decodes to one label matching no runner.
- Updating a copied `snippets/ci.yml`: take the snippet's `app`/`workflows`/`renovate` outputs and classifier lines, `lint` job (condition and inputs), `check` job and `workflow_dispatch` inputs. Keep the repo's own lines for extra areas and slow tests (outputs, classifier, dispatch inputs, `needs`, `env`, filter); a lost filter line goes unnoticed. Copies from before v1.5.0 may have no filter: add a line per extra area and slow test, as the snippet comments show. Partial updates break silently: the old classifier emits only `lint`, so new outputs stay empty and lint never runs while `check` passes. `lint.yml` pins before v1.4.0 reject the `actionlint`/`zizmor` inputs and before v1.5.0 `gate-exempt`, so bump the pin first. Never pin a PR-branch commit: squash/rebase merge plus branch deletion orphans it and online zizmor fails `impostor-commit`.
- Manual runs select areas: per-area `workflow_dispatch` checkboxes (`app`, `workflows`, `renovate`), all default `true`, so a plain dispatch runs everything as before. Dispatch inputs exist only on the default branch, so they appear after the workflow merges.
- Run `actionlint` without paths (finds `.yml` and `.yaml`); pass snippets outside `.github/workflows` separately.

## Tool integrity

- Shortest path: call the reusable [`lint.yml`](../.github/workflows/lint.yml) (actionlint attested, zizmor, Renovate validator) instead of copying the three lint jobs ([snippet](../snippets/ci.yml)).
- Replacing copied jobs with it: compare every step of the removed jobs first (a validator can hide in the actionlint job); leave `renovate` at its default when the repo has a Renovate config.
- The call audits every workflow in the repo online: a pin comment must be the exact tag (`# v7.0.1`, not `# v7`), or zizmor fails on workflows the PR did not touch.
- With mise (without `lint.yml`): pin actionlint in `mise.toml`, install via the SHA-pinned mise action. Mise config changes select `lint`. Set the action's `version` input if the mise binary must be pinned.
- Without mise: pin `ACTIONLINT_VERSION` in `env:` with a `# renovate:` annotation; download the release archive, verify it, then extract (actionlint >= 1.7.11, [upstream](https://github.com/rhysd/actionlint/blob/main/docs/install.md#prebuilt-binaries)):

```yaml
- env:
    GH_TOKEN: ${{ github.token }}
  run: |
    archive="actionlint_${ACTIONLINT_VERSION}_linux_amd64.tar.gz"
    gh release download "v${ACTIONLINT_VERSION}" --repo rhysd/actionlint --pattern "$archive"
    gh attestation verify "$archive" --repo rhysd/actionlint
    tar -xzf "$archive" actionlint
    ./actionlint -color
```

- Caches: save only from trusted main runs (`github.workflow == 'CI'`, main, push). Jobs that never run on push (scheduled e2e) also save from `schedule` on main. mise-action keys include `install_args`, so narrow lint installs get their own entry.
- zizmor: zizmor-action passes `github.token` for online audits; via mise, set `GH_TOKEN`.
- Attestation proves provenance, not review; keep tool bumps as reviewable PRs.
- Committed generated output: regenerate, `git add --intent-to-add`, then `git diff --exit-code HEAD -- <output>` (catches deletions and new files).
- Release jobs: test outputs on push, tag and dispatch; PR-only runs never exercise them.
- Draft-to-ready gates: require checks from after the ready transition; a queued suite without runs is no evidence. A no-check fallback delay counts from the later of ready transition and newest suite.

## Release types

- release-please `changelog-sections`: a visible type triggers a release and is listed; `"hidden": true` does neither. "Release but hide" does not exist per type. Breaking changes always release and show.
- Bump: breaking → major, `feat` → minor, any other visible type → patch.
- Pick the type by what the repo's users notice, not by the files touched:
  - `feat`: they can do something new, UI included. `fix`: something wrong, confusing or ugly got better (restyled button). `perf`: noticeably faster.
  - Nothing noticeable → `refactor`, `docs`, `test`, `build`, `ci`, `chore`.
- Setup: ask the user, then record the answers in the repo's `AGENTS.md` under Git:
  - Who are the users and what reaches them? App: UI and behaviour. Library: public API. Docs or presets repo: the text itself, so content is `feat`/`fix` and `docs` is only text about the repo.
  - Should `refactor` release? No (default): hidden. Yes: visible as the last visible section, named `Maintenance`, so it stays below what users care about. renovate-base types normal npm and Cargo runtime updates `refactor`, so this also decides whether those release; Go and Python ones are `fix` and always do.
  - Publishes an image? Renovate alerts miss OS packages in base images. To release on base image updates, set `semanticCommitType: "fix"` for the runtime base image in `.github/renovate.json5`.
- Security updates are `fix(deps): … [SECURITY]` through renovate-base and always release. A repo that does not extend it sets `vulnerabilityAlerts.semanticCommitType: "fix"` before hiding `refactor`.
- Reverts: rewrite the subject to `revert: <original subject>`. release-please cannot parse the default `Revert "…"` of `git revert` and GitHub's Revert button, so it neither releases nor lists it.
- One-off release of hidden commits: commit footer `Release-As: x.y.z`.
- Contributor credit: `"include-commit-authors": true` adds the commit author to each entry. `Co-authored-by` is not listed, so when reworking an outside PR keep the contributor's commit (cherry-pick, fixes on top) and rebase-merge; a squash credits only the author of the PR it merges.

## Security

Public repos only; private ones lack the Security tab without Advanced Security.

- Every public repo: `SECURITY.md` ([template](../templates/SECURITY.template.md)) and private vulnerability reporting enabled (`gh api -X PUT repos/<owner>/<repo>/private-vulnerability-reporting`).
- With code: [CodeQL](../snippets/codeql.yml), its own workflow, never in `check`. Opt-in: ask the user before adding it (extra workflow, Security-tab alerts to triage).
- Shipping binaries or images others pull: base images pinned by digest, release provenance via `actions/attest-build-provenance`.
- Scorecard is not a preset: it mostly repeats pins, `permissions`, zizmor and Renovate; Code-Review and Branch-Protection stay low solo. Run the CLI ad hoc if a score is wanted (expect 6-7/10).
