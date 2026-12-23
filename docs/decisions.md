# Decisions — Team Believe To-Do App

## Product
A simple to-do list web app with user accounts. Users can sign up, log in, create/rename/delete lists, and add/edit/done/delete items. Data lives on the server and is isolated per user.

## Stack
- **Frontend:** React + Vite
- **Backend + Auth + Database:** Supabase (Postgres, email/password auth, Row Level Security)
- **Hosting:** Vercel (connected to GitHub, auto-deploys on push, public HTTPS URL)
- **Repository:** GitHub (private, shared with judges)
- **Styling:** plain CSS, responsive (mobile + desktop)

## Data model
- `users`: id, email, password_hash (handled by Supabase Auth), created_at
- `lists`: id, user_id (owner), name, created_at
- `items`: id, list_id, text, done (boolean), created_at

Every query filters by owner `user_id`. Users can never read or change another user's data, including via URL or API manipulation.

## Auth
- Managed via Supabase Auth (email + password).
- Passwords are never stored in plain text (Supabase handles hashing).
- Sessions persist across page refreshes until logout or expiry.
- Signed-out visitors are redirected to the login page.
- Clear errors for wrong credentials, duplicate accounts, and empty fields.

## Security
- Secrets and API keys are kept out of the repository (`.env` locally, platform environment variables in production).
- All traffic is over HTTPS (Vercel provides this by default).
- Row Level Security on Supabase enforces user isolation at the database layer.

## Stretch goals (optional — only after all required features work live)
CI tests, dark mode, "clear completed" button, All/Open/Done filters.

## Team split (suggested)
- Frontend/UI
- Backend/API + auth
- Deployment/DevOps
- README + QA

## Deliverables
- Live URL (deployed app)
- Repository link
- README (this repo)
- Test account for judges