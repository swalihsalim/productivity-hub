# Student Productivity Hub

A web app for students to keep tasks, timetable and deadlines in one place.

**Live site:** https://productivity-hub.swalihsalim25.workers.dev (click **Try the demo**, no account needed)

**Status:** working and online. New sign ups are limited until an email service is added, because Supabase's built-in one only sends to the project's team.

## Features

**Working now**

- Demo with sample data that runs in the browser, without an account
- Accounts: sign up with email confirmation, log in, log out and password reset
- Data saved in PostgreSQL, with Row Level Security so each user can access only their own
- Dashboard with figures and an upcoming list calculated from your tasks and deadlines
- Tasks: add, edit, complete, delete, and filter by status or priority
- Timetable: classes laid out by day, with a warning when two overlap
- Deadlines: exams and submissions with the days left, nearest first
- Light, dark and auto themes, with the choice saved in the browser
- Navigation with a separate address for each screen, and a bottom menu on phones

**Planned**

- Email service, so anyone can sign up

## Built with

- React and Vite
- React Router
- Tailwind CSS v4
- Supabase (accounts and database)
- Cloudflare Workers (hosting)

## Run it locally

You need [Node.js](https://nodejs.org) and a free [Supabase](https://supabase.com) project.

1. In Supabase, paste `supabase/schema.sql` into the SQL Editor and run it once.
2. In Supabase, open the URL settings under Authentication and set the Site URL to `http://localhost:5173`.
3. Copy `.env.example` to `.env.local` and fill in your Project URL and publishable key.
4. Install and start the app:

```powershell
npm install
npm run dev
```

Then open the address shown in the terminal, usually http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build in `dist` |
| `npm run lint` | Checks the code for problems |

## Put it online

The app is a static site, hosted on Cloudflare Workers. `wrangler.jsonc` tells Cloudflare which files to serve. Connect the GitHub repository in Cloudflare, then use these settings:

| Cloudflare setting | Value |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Build variables and secrets | `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` |

The two values must be build variables. Cloudflare's other "Variables and Secrets" section is not visible to the build.

After the first deployment, set the Site URL in Supabase to the new address, and add `http://localhost:5173` to the Redirect URLs so email links still work locally.

## Security

- Row Level Security rules in `supabase/schema.sql` limit each user to their own rows.
- `public/_headers` stops other websites from embedding the app, which protects the login page.
- The app uses only the publishable key, which is meant to be visible in a browser. Secret keys never go in this project.

## Project structure

| File | Purpose |
|---|---|
| `src/App.jsx` | Chooses between login, demo and the user's account, and matches addresses to screens |
| `src/supabase.js` | Connects to Supabase and reads email links |
| `src/AuthCard.jsx`, `src/PasswordField.jsx`, `src/authErrors.js` | Shared parts of the login and password screens |
| `src/useSession.js` | Tracks who is logged in |
| `src/Layout.jsx` | Sidebar, phone menu and page frame |
| `src/PageHeader.jsx` | Title, theme buttons and log out at the top of each screen |
| `src/pages/` | One file per screen |
| `src/TaskForm.jsx` | Form for adding and editing a task |
| `src/TaskRow.jsx` | One task in the list |
| `src/ClassForm.jsx` | Form for adding and editing a class |
| `src/DeadlineForm.jsx` | Form for adding and editing a deadline |
| `src/RowActions.jsx` | Edit and Delete buttons |
| `src/DataProvider.jsx`, `src/dataContext.js` | Load the user's data once and share it with every screen |
| `src/DemoProvider.jsx`, `src/demoData.js` | The demo and its sample data |
| `src/useTable.js` | Loads one database table and saves changes to it |
| `src/rows.js` | Converts between database rows and app items |
| `src/useTasks.js`, `src/useClasses.js`, `src/useDeadlines.js` | Give screens each kind of data |
| `src/SaveError.jsx` | Message shown when a change could not be saved |
| `src/useAddEdit.js` | Tracks which form is open |
| `src/timetable.js` | Day names and the overlap check |
| `src/compareTasks.js` | The order tasks are listed in |
| `src/dates.js` | Date helpers, such as "Today" and overdue checks |
| `src/styles.js` | Styles shared between screens |
| `src/ThemeToggle.jsx` | Light, dark and auto buttons |
| `src/useTheme.js` | Applies and saves the theme |
| `src/index.css` | Tailwind setup and the dark mode rule |
| `supabase/schema.sql` | Database tables and security rules |
| `wrangler.jsonc` | Cloudflare hosting settings |
