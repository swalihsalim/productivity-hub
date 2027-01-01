import { useContext } from 'react'
import { NavLink, Outlet } from 'react-router'
import SaveError from './SaveError'
import { DataContext } from './dataContext'
import { muted, primaryButton } from './styles'

const navItems = [
  { label: 'Dashboard', path: '/' },
  { label: 'Tasks', path: '/tasks' },
  { label: 'Timetable', path: '/timetable' },
  { label: 'Deadlines', path: '/deadlines' },
  { label: 'Study time', path: '/study' },
]

const sidebarLink = ({ isActive }) =>
  `block rounded-lg px-3 py-2 text-sm font-medium ${
    isActive
      ? 'bg-indigo-600 text-white'
      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
  }`

const phoneLink = ({ isActive }) =>
  `flex-1 border-t-2 py-4 text-center text-xs font-medium ${
    isActive
      ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400'
      : 'border-transparent text-slate-600 dark:text-slate-400'
  }`

export default function Layout() {
  const { loaded, loadFailed, reload, isDemo } = useContext(DataContext)

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <aside className="hidden md:block w-60 shrink-0 p-6 bg-white border-r border-slate-200 dark:bg-slate-900 dark:border-slate-800">
        <h1 className="text-xl font-bold mb-8 text-slate-900 dark:text-white">Productivity Hub</h1>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={sidebarLink}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* The extra bottom padding keeps content clear of the phone menu */}
      <main className="min-w-0 flex-1 p-6 pb-24 md:p-10">
        {isDemo && (
          <p className="mb-6 rounded-lg bg-indigo-100 px-4 py-3 text-sm text-indigo-800 dark:bg-indigo-500/15 dark:text-indigo-200">
            You are using the demo. Try anything you like: changes are not saved, and refreshing starts again.
          </p>
        )}
        {loaded && <Outlet />}
        {!loaded && !loadFailed && <p className={muted}>Loading your data</p>}
        {loadFailed && (
          <div role="alert">
            <p className="mb-4">Your data could not be loaded. Check your connection and try again.</p>
            <button onClick={reload} className={primaryButton}>
              Try again
            </button>
          </div>
        )}
      </main>

      <SaveError />

      <nav className="fixed inset-x-0 bottom-0 flex border-t border-slate-200 bg-white md:hidden dark:border-slate-800 dark:bg-slate-900">
        {navItems.map((item) => (
          <NavLink key={item.path} to={item.path} className={phoneLink}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
