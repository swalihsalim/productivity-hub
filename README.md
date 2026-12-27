# Student Productivity Hub

A web app for students to keep tasks, timetable and deadlines in one place.

**Status:** in development. All four screens work, and data is saved in the browser. The database design is ready, and connecting the app to it comes next.

## Features

**Working now**

- Dashboard with figures and an upcoming list calculated from your tasks and deadlines
- Tasks: add, edit, complete, delete, and filter by status or priority
- Timetable: classes laid out by day, with a warning when two overlap
- Deadlines: exams and submissions with the days left, nearest first
- Light, dark and auto themes, with the choice saved in the browser
- Navigation with a separate address for each screen, and a bottom menu on phones

**Planned**

- User accounts with Supabase Auth
- PostgreSQL database with Row Level Security, so each user can access only their own data
- Deployment on Cloudflare Pages

## Built with

- React and Vite
- React Router
- Tailwind CSS v4

## Run it locally

You need [Node.js](https://nodejs.org) installed.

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

## Database

`supabase/schema.sql` creates the tables and their Row Level Security rules. To set it up, create a project on [Supabase](https://supabase.com), paste the file into the SQL Editor and run it once. The app doesn't use the database yet.

## Project structure

| File | Purpose |
|---|---|
| `src/App.jsx` | Connects each address to its screen |
| `src/Layout.jsx` | Sidebar, phone menu and page frame |
| `src/PageHeader.jsx` | Title and theme buttons at the top of each screen |
| `src/pages/` | One file per screen |
| `src/TaskForm.jsx` | Form for adding and editing a task |
| `src/TaskRow.jsx` | One task in the list |
| `src/ClassForm.jsx` | Form for adding and editing a class |
| `src/DeadlineForm.jsx` | Form for adding and editing a deadline |
| `src/RowActions.jsx` | Edit and Delete buttons |
| `src/useSavedList.js` | Reads and saves data in the browser |
| `src/useTasks.js`, `src/useClasses.js`, `src/useDeadlines.js` | One per kind of data, built on `useSavedList` |
| `src/useAddEdit.js` | Tracks which form is open |
| `src/timetable.js` | Day names and the overlap check |
| `src/compareTasks.js` | The order tasks are listed in |
| `src/dates.js` | Date helpers, such as "Today" and overdue checks |
| `src/styles.js` | Styles shared between screens |
| `src/ThemeToggle.jsx` | Light, dark and auto buttons |
| `src/useTheme.js` | Applies and saves the theme |
| `src/index.css` | Tailwind setup and the dark mode rule |
| `supabase/schema.sql` | Database tables and security rules |
