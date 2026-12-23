# Team Believe — To-Do App

A simple to-do list web app with user accounts. Built and deployed as a team project.

## What was built
- User sign up, log in, and log out (session persists across refreshes)
- Create, rename, and delete lists (with confirmation)
- Add, edit, mark done/not done, and delete items
- Each list shows its open-item count
- All data stored on the server; users only see their own lists and items
- Responsive UI for phone and desktop
- Live on a public HTTPS URL

## Stack
- Frontend: React + Vite
- Backend + Auth + Database: Supabase (Postgres, email/password auth, Row Level Security)
- Hosting: Vercel

## How to run locally
1. Clone the repo:
   ```
   git clone <repo-url>
   cd Team-Believe-warmup
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Copy the environment example and fill in your Supabase credentials:
   ```
   cp .env.example .env
   ```
4. Start the dev server:
   ```
   npm run dev
   ```
5. Open the local URL shown (usually `http://localhost:5173`).

## Environment variables
Create a `.env` file with your Supabase project URL and anon key:
```
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```
Never commit `.env` to the repository.

## Test account (for judges)
- Email: `judge@team-believe.test`
- Password: `TestPass123!`
- Comes with at least one list containing a mix of done and open items.

## Known issues
None at time of submission.

## License
MIT