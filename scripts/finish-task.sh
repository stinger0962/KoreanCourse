#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<'USAGE'
Usage: scripts/finish-task.sh "commit message" [base-branch]

Commits current changes, pushes the current branch, opens a GitHub pull request,
and optionally enables auto-merge when the GitHub CLI is authenticated.

Requirements:
  - git remote named origin
  - authenticated push access
  - GitHub CLI (`gh`) authenticated for PR creation/merge

Environment:
  AUTO_MERGE=true    Enable GitHub auto-merge after creating the PR.
  MERGE_METHOD=squash|merge|rebase    Merge method for auto-merge. Default: squash.
USAGE
}

if [[ $# -lt 1 || $# -gt 2 ]]; then
  usage
  exit 2
fi

commit_message="$1"
base_branch="${2:-main}"
current_branch="$(git branch --show-current)"
merge_method="${MERGE_METHOD:-squash}"

if [[ -z "$current_branch" ]]; then
  echo "Unable to detect the current git branch."
  exit 1
fi

if ! git remote get-url origin >/dev/null 2>&1; then
  echo "Missing git remote 'origin'. Add one before pushing: git remote add origin <repo-url>"
  exit 1
fi

if [[ -z "$(git status --porcelain)" ]]; then
  echo "No local changes to commit."
  exit 0
fi

git add -A
git commit -m "$commit_message"
git push -u origin "$current_branch"

if command -v gh >/dev/null 2>&1; then
  pr_url="$(gh pr create --base "$base_branch" --head "$current_branch" --title "$commit_message" --body "Automated PR created by scripts/finish-task.sh after task completion.")"
  echo "Created PR: $pr_url"

  if [[ "${AUTO_MERGE:-false}" == "true" ]]; then
    gh pr merge "$pr_url" --auto --"$merge_method"
    echo "Auto-merge enabled using method: $merge_method"
  else
    echo "AUTO_MERGE is not true; leaving PR open for review."
  fi
else
  echo "GitHub CLI not found. Branch was pushed, but PR creation was skipped."
fi
