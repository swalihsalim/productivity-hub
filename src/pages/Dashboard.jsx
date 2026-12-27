import PageHeader from '../PageHeader'
import { card, muted } from '../styles'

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

export default function Dashboard() {
  return (
    <>
      <PageHeader title="Good evening, Swalih" subtitle="Here's what's on your plate this week." />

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
    </>
  )
}
