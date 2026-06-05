# Korean Course

This repository will host an interactive beginner Korean course focused on short daily sessions, practical listening, pronunciation, and real-world conversation.

## CI/CD and task completion workflow

The repository includes GitHub Actions workflows for continuous integration and VPS deployment:

- `.github/workflows/ci.yml` runs on pull requests and pushes to `main` or `work`.
- `.github/workflows/deploy.yml` deploys `main` to a VPS after merge or manual dispatch.
- `scripts/finish-task.sh` is a local helper to commit changes, push the current branch, create a GitHub PR, and optionally enable auto-merge.

## Required GitHub secrets for VPS deployment

Configure these repository secrets in GitHub before enabling production deployment:

| Secret | Purpose |
| --- | --- |
| `VPS_HOST` | VPS hostname or IP address |
| `VPS_USER` | SSH user for deployment |
| `VPS_SSH_KEY` | Private SSH key with deploy access |
| `VPS_DEPLOY_PATH` | Absolute path to the checked-out app on the VPS |

Do not commit server credentials, private keys, API keys, or `.env` files.

## Local task completion automation

After completing a task locally, run:

```bash
scripts/finish-task.sh "Describe the completed task"
```

To target a base branch other than `main`:

```bash
scripts/finish-task.sh "Describe the completed task" develop
```

To request GitHub auto-merge after the PR is created:

```bash
AUTO_MERGE=true MERGE_METHOD=squash scripts/finish-task.sh "Describe the completed task"
```

The script requires:

1. a configured `origin` remote,
2. permission to push the current branch,
3. authenticated GitHub CLI access for PR creation and merge automation.

## Current repository state

The CI/CD foundation is installed before the application scaffold. Once the web app is added, CI automatically runs dependency installation, linting, type checks, tests, and production builds when matching `package.json` scripts exist.
