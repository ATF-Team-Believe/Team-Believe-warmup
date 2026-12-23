# Contributing to Team Believe To-Do App

Please read this guide before opening issues or pull requests.

## How to contribute

See the detailed [GitHub workflow](docs/workflow.md) for the full step-by-step process (pick an issue, assign yourself, fork, branch naming, commits, PRs, and merges).

Quick summary:
1. Fork the repo and create a new branch from `main`.
2. Make your changes.
3. Commit using [Conventional Commits](https://www.conventionalcommits.org/).
4. Open a pull request against `main`.

## Commit message convention

We use **Conventional Commits**. Every commit message must follow this format:

```
<type>[optional scope]: <description>
```

### Types

| Type | Use when |
|------|----------|
| `feat` | A new feature for the user |
| `fix` | A bug fix |
| `docs` | Documentation only changes |
| `style` | Formatting, missing semicolons, etc. (no code change) |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `perf` | A code change that improves performance |
| `test` | Adding or correcting tests |
| `chore` | Build processes, auxiliary tools, libraries, etc. |

### Examples

```
feat(lists): add rename list button
fix(auth): show error on wrong credentials
docs(readme): add test account credentials
chore(deps): update react to latest version
```

## Pull requests

- Keep PRs small and focused on one thing.
- Link the issue it resolves (if any).
- Make sure the app still builds and runs locally before requesting review.
- All PRs need at least one approval from a teammate before merging.

## Code style

- Follow the existing formatting and naming in the codebase.
- No secrets or API keys in commits — use `.env` locally and platform environment variables in production.

## Questions?

Open an issue or ask in the team chat.
