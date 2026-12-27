# Student Productivity Hub

A web app for students to keep tasks, timetable and deadlines in one place.

**Status:** in development. The dashboard is a static layout with sample data.

## Features

**Working now**

- Dashboard layout with a sidebar, stat cards and a task list
- Light, dark and auto themes, with the choice saved in the browser

**Planned**

- Tasks, Timetable and Deadlines screens
- User accounts with Supabase Auth
- PostgreSQL database with Row Level Security, so each user can access only their own data
- Deployment on Cloudflare Pages

## Built with

- React and Vite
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

## Project structure

| File | Purpose |
|---|---|
| `src/App.jsx` | Dashboard page |
| `src/ThemeToggle.jsx` | Light, dark and auto buttons |
| `src/useTheme.js` | Applies and saves the theme |
| `src/index.css` | Tailwind setup and the dark mode rule |
