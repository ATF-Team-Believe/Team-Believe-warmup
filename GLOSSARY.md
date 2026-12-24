# Glossary — Team Believe To-Do App

Shared vocabulary for the todo app domain.

## Terms

| Term | Definition |
|------|------------|
| User | A registered account with an email and password. Can sign up, log in, log out. |
| List | A named collection of items owned by one user. |
| Item | A to-do entry inside a list. Has text, a done flag, and a created timestamp. |
| Open item | An item whose `done` flag is false. |
| Done item | An item whose `done` flag is true. Visibly distinct from open items. |
| Owner | The user who created a list. Only the owner can read, rename, or delete their lists. |
| RLS | Row Level Security. Postgres policies that enforce `auth.uid() = user_id` so users never see another user's data. |
| Session | The authenticated state that persists across page refreshes until logout or expiry. |
| Test account | A pre-seeded judge account with at least one list and a mix of done/open items. |

## How to use

- Add new terms here when you introduce a domain concept.
- If a term's meaning changes, update this file and note the change in an ADR.