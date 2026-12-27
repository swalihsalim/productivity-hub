import ThemeToggle from './ThemeToggle'

const stats = [
  { label: 'Tasks due today', value: 4, color: 'bg-indigo-500' },
  { label: 'Completed this week', value: 12, color: 'bg-emerald-500' },
  { label: 'Upcoming deadlines', value: 3, color: 'bg-amber-500' },
  { label: 'Overdue', value: 1, color: 'bg-rose-500' },
]

const tasks = [
  { title: 'Linear algebra assignment', subject: 'Maths', priority: 'High', due: 'Today' },
  { title: 'Python lab record', subject: 'Programming', priority: 'Medium', due: 'Tomorrow' },
  { title: 'Read chapter 3', subject: 'Statistics', priority: 'Low', due: 'Fri' },
]

const priorityStyle = {
  High: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
  Medium: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  Low: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
}

const navItems = ['Dashboard', 'Tasks', 'Timetable', 'Deadlines']

const card = 'rounded-xl bg-white border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800'
const muted = 'text-slate-500 dark:text-slate-400'

function App() {
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <aside className="hidden md:block w-60 p-6 bg-white border-r border-slate-200 dark:bg-slate-900 dark:border-slate-800">
        <h1 className="text-xl font-bold mb-8 text-slate-900 dark:text-white">Productivity Hub</h1>
        <nav className="space-y-1">
          {navItems.map((item, i) => (
            <a
              key={item}
              href="#"
              className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                i === 0
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              {item}
            </a>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-6 md:p-10">
        <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">Good evening, Swalih</h2>
            <p className={muted}>Here's what's on your plate this week.</p>
          </div>
          <ThemeToggle />
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-10">
          {stats.map((s) => (
            <div key={s.label} className={`${card} p-5`}>
              <div className={`h-1.5 w-10 rounded-full ${s.color} mb-4`} />
              <p className="text-3xl font-bold">{s.value}</p>
              <p className={`text-sm ${muted}`}>{s.label}</p>
            </div>
          ))}
        </section>

        <section className={card}>
          <div className="flex items-center justify-between p-5 border-b border-slate-200 dark:border-slate-800">
            <h3 className="font-semibold">Upcoming tasks</h3>
            <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
              + Add task
            </button>
          </div>
          <ul>
            {tasks.map((t) => (
              <li
                key={t.title}
                className="flex items-center justify-between p-5 border-b last:border-0 border-slate-100 dark:border-slate-800"
              >
                <div>
                  <p className="font-medium">{t.title}</p>
                  <p className={`text-sm ${muted}`}>{t.subject}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${priorityStyle[t.priority]}`}>
                    {t.priority}
                  </span>
                  <span className={`text-sm w-20 text-right ${muted}`}>{t.due}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}

export default App