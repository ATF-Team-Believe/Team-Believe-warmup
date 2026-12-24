# Domain docs — single-context layout

This repo uses a single-context domain docs layout.

## Files

- `GLOSSARY.md` (repo root) — shared vocabulary for the todo app domain
- `docs/adr/` — Architecture Decision Records

## Consumer rules

1. **Read `GLOSSARY.md` first** when you encounter an unfamiliar term in code, issues, or PRs.
2. **Add terms to `GLOSSARY.md`** when you introduce a new domain concept (e.g. "list", "item", "open item", "done item").
3. **Write an ADR in `docs/adr/`** when you make a significant architectural decision (e.g. auth provider, database choice, hosting platform).
4. ADR filenames follow the format: `YYYYMMDD-short-description.md`
5. Domain docs live at the repo root, not per-package — this is a single-context repo.

## Monorepo check

This repo has no `package.json` workspaces, no `pnpm-workspace.yaml`, and no `packages/` directory, so it remains single-context. If it becomes a monorepo later, switch to `GLOSSARY-MAP.md` + per-context `GLOSSARY.md` files.