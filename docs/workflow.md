# GitHub Workflow — How team members push to the repo

This document describes the standard process every teammate should follow when contributing code. The goal is to keep `main` clean, deployable, and traceable.

## Overview

1. Pick an issue
2. Assign yourself
3. Fork the repo
4. Clone your fork locally
5. Create a feature branch (`feat/`, `fix/`, `chore/`, `docs/`)
6. Commit using Conventional Commits
7. Push to your fork
8. Open a pull request against `main`
9. Get review & approval
10. Merge (squash or rebase, keep `main` linear)

---

## Step 1: Pick an issue

- Look at the open issues in the repository.
- Choose an issue that matches your skillset and that no one is already assigned to.
- Comment on the issue to let the team know you plan to work on it.

> **Planned:** We will add a GitHub Action to auto-assign the issue to whoever comments `/assign` or links a PR. Until then, manually assign yourself in the GitHub UI.

## Step 2: Assign yourself

- In GitHub, open the issue.
- Click the **Assignees** sidebar and add yourself.
- If you can no longer work on it, unassign yourself and comment so someone else can pick it up.

## Step 3: Fork the repo

We use the **fork-and-pull-request** model. Everyone works from their own fork, never pushing directly to `main`.

1. Click **Fork** on the repository page.
2. Choose your personal account as the destination.
3. Clone your fork (not the original repo):

   ```bash
   git clone https://github.com/<your-username>/Team-Believe-warmup.git
   cd Team-Believe-warmup
   ```

4. Add the original repo as the `upstream` remote so you can pull latest changes:

   ```bash
   git remote add upstream https://github.com/<team-org>/Team-Believe-warmup.git
   ```

   Verify remotes:

   ```bash
   git remote -v
   ```

## Step 4: Keep `main` clean

- **Never push directly to `main`.**
- `main` is always deployable and reflects the live URL.
- Before starting new work, sync your local `main` with upstream:

   ```bash
   git checkout main
   git pull upstream main
   git push origin main   # push to your fork so your fork's main is also current
   ```

## Step 5: Create a branch

Create a new branch from `main` for every issue/PR. Use this naming convention:

```
<type>/<short-description>
```

### Valid types

| Type | Use when |
|------|----------|
| `feat/` | New user-facing feature |
| `fix/` | Bug fix |
| `chore/` | Tooling, dependencies, config, non-code changes |
| `docs/` | Documentation only |
| `style/` | Formatting, semicolons, no code change |
| `refactor/` | Code change that neither fixes a bug nor adds a feature |
| `test/` | Adding or correcting tests |

### Examples

```
feat/add-rename-list-button
fix/login-error-message
chore/update-supabase-sdk
docs/readme-test-account
```

Create and switch to the branch:

```bash
git checkout -b feat/add-rename-list-button
```

## Step 6: Commit your changes

All commit messages must follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>[optional scope]: <description>
```

### Examples

```
feat(lists): add rename list button
fix(auth): show error on wrong credentials
docs(readme): add test account credentials
chore(deps): update react to latest version
```

Commit often, but keep each commit focused on one thing:

```bash
git add .
git commit -m "feat(lists): add rename list button"
```

## Step 7: Push to your fork

Push your branch to your own fork (origin), not to the original repo:

```bash
git push origin feat/add-rename-list-button
```

## Step 8: Open a pull request

1. Go to your fork on GitHub.
2. Click **Compare & pull request** for your recently pushed branch.
3. Base repository: the team repo / `main`
4. Head repository: your fork / your branch
5. Use the [PR template](.github/PULL_REQUEST_TEMPLATE.md).
6. Link the issue it resolves (e.g., `Closes #12`).
7. Request at least one teammate as a reviewer.

## Step 9: Review & approval

- All PRs need at least **one approval** from a teammate before merging.
- Respond to review comments with new commits on the same branch (push again to update the PR).
- Make sure the app still builds and runs locally before requesting review.

## Step 10: Merge

- Once approved, merge the PR into `main`.
- Prefer **squash and merge** to keep `main` history clean, or **rebase and merge** if you want to preserve individual commits.
- Do **not** use "create a merge commit" unless the team agrees otherwise.
- After merging, delete the feature branch from your fork (optional but tidy).

---

## Quick reference

```bash
# 1. Clone your fork
git clone https://github.com/<your-username>/Team-Believe-warmup.git
cd Team-Believe-warmup

# 2. Add upstream
git remote add upstream https://github.com/<team-org>/Team-Believe-warmup.git

# 3. Sync main before starting
git checkout main
git pull upstream main
git push origin main

# 4. Create feature branch
git checkout -b feat/my-feature

# 5. Commit
git add .
git commit -m "feat(scope): description"

# 6. Push
git push origin feat/my-feature
```

## Rules summary

| Rule | Why |
|------|-----|
| Never push to `main` | Keeps `main` deployable |
| Always branch from `main` | Avoids merging stale work |
| Use Conventional Commits | Auto changelogs, clear history |
| One PR per issue/branch | Easier review and rollback |
| PR needs 1 approval | Catches bugs before they reach users |
| No secrets in commits | Security requirement for the challenge |

If you're unsure about any step, ask in the team chat before pushing.