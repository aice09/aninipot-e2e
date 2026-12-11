# aninipot-e2e

End-to-end tests for [Aninipot](https://github.com/aice09/aninipot) against real GitHub: real pull requests, issues, releases, check runs, reviews and labels.

The workflows use Aninipot's `mock` provider with fixed model output, so the tests need no API key and give the same result every time. They test the GitHub side: posting, anchoring, suggestions, the merge gate, re-runs, the override label, dedupe and cleanup of model output. Model quality is tested elsewhere.

## Run

```bash
gh repo clone aice09/aninipot-e2e && cd aninipot-e2e
scripts/run-e2e.sh            # about 5 minutes; cleans up after itself
KEEP=1 scripts/run-e2e.sh     # keep the pull request, issue and release for a look
```

The script needs a `gh` login with write access. It must be a person's token, because events created with `GITHUB_TOKEN` do not start workflows.

## Scenarios

| Workflow | Scenario | Checks |
|---|---|---|
| `review.yml` | Pull request with an off-by-one, a magic number and a fake AWS key ID | Check fails (gate blocked); one COMMENT review; marker counts `P0:1,P1:1`; invented finding dropped; 3 inline comments; P1 comment has Finding, Resolution and a `suggestion` block on line 4; secret scan P0 on line 11 without the value |
| `review.yml` | Re-run the blocked check | Still fails; no second review |
| `review.yml` | Add the `aninipot-override` label | New run passes with `gate=overridden` |
| `commit.yml` | Same pull request | One commit comment with the head marker |
| `issue.yml` | New issue | Triage comment with `P2 · Medium`; invented duplicate dropped; only the existing `bug` label applied |
| `release.yml` | Release with hand-written notes, then `workflow_dispatch` | Intro kept; Aninipot notes marker added; change without a real commit dropped |

The fake key ID is built when the script runs, so no key-shaped string is committed to `main`.

## Version under test

The workflows use `aice09/aninipot/actions/*@v0.2`, the release branch. Change the ref in `.github/workflows/` to test another version.
