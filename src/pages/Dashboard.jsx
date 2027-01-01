import { Link } from 'react-router'
import PageHeader from '../PageHeader'
import StudyTimeChart from '../StudyTimeChart'
import WorkDoneChart from '../WorkDoneChart'
import { compareTasks } from '../compareTasks'
import { dayFromToday, daysUntil, formatDue, greeting, isCompletedThisWeek, isOverdue } from '../dates'
import { card, muted, primaryButton, priorityStyle } from '../styles'
import { useDeadlines } from '../useDeadlines'
import { useStudySessions } from '../useStudySessions'
import { useTasks } from '../useTasks'

const LIST_LIMIT = 5

export default function Dashboard({ name }) {
  const { tasks } = useTasks()
  const { deadlines } = useDeadlines()
  const { sessions } = useStudySessions()

  const unfinished = tasks.filter((task) => !task.completedAt).sort(compareTasks)
  const upcoming = unfinished.slice(0, LIST_LIMIT)

  const stats = [
    {
      label: 'Tasks due today',
      value: unfinished.filter((task) => task.due === dayFromToday(0)).length,
      color: 'bg-indigo-500',
    },
    { label: 'Completed this week', value: tasks.filter(isCompletedThisWeek).length, color: 'bg-emerald-500' },
    {
      label: 'Upcoming deadlines',
      value: deadlines.filter((d) => daysUntil(d.date) >= 0).length,
      color: 'bg-amber-500',
    },
    { label: 'Overdue', value: tasks.filter(isOverdue).length, color: 'bg-rose-500' },
  ]

  return (
    <>
      <PageHeader title={name ? `${greeting()}, ${name}` : greeting()} subtitle="Here's what's on your plate this week." />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-10">
        {stats.map((s) => (
          <div key={s.label} className={`${card} p-5`}>
            <div className={`h-1.5 w-10 rounded-full ${s.color} mb-4`} />
            <p className="text-3xl font-bold">{s.value}</p>
            <p className={`text-sm ${muted}`}>{s.label}</p>
          </div>
        ))}
      </section>

      <div className="mb-10 grid gap-4 lg:grid-cols-2">
        <WorkDoneChart tasks={tasks} />
        <StudyTimeChart sessions={sessions} />
      </div>

      <section className={card}>
        <div className="flex items-center justify-between p-5 border-b border-slate-200 dark:border-slate-800">
          <h3 className="font-semibold">Upcoming tasks</h3>
          <Link to="/tasks?add=1" className={primaryButton}>
            + Add task
          </Link>
        </div>

        {upcoming.length === 0 ? (
          <p className={`p-10 text-center ${muted}`}>
            {tasks.length === 0 ? 'No tasks yet. Add your first one.' : 'All tasks are done.'}
          </p>
        ) : (
          <ul>
            {upcoming.map((task) => (
              <li
                key={task.id}
                className="flex flex-col gap-3 p-5 border-b last:border-0 border-slate-100 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800"
              >
                <div className="min-w-0">
                  <p className="font-medium wrap-break-word">{task.title}</p>
                  {task.subject && <p className={`text-sm wrap-break-word ${muted}`}>{task.subject}</p>}
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${priorityStyle[task.priority]}`}>
                    {task.priority}
                  </span>
                  <span
                    className={`text-sm sm:min-w-20 sm:text-right ${
                      isOverdue(task) ? 'font-medium text-rose-600 dark:text-rose-400' : muted
                    }`}
                  >
                    {isOverdue(task) && 'Overdue: '}
                    {formatDue(task.due)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}

        {unfinished.length > LIST_LIMIT && (
          <Link
            to="/tasks"
            className="block border-t border-slate-200 p-4 text-center text-sm font-medium text-indigo-600 hover:underline dark:border-slate-800 dark:text-indigo-400"
          >
            View all tasks
          </Link>
        )}
      </section>
    </>
  )
}
