import { useState } from 'react'
import { formatDue, isOverdue } from './dates'
import { muted, priorityStyle } from './styles'

const textButton =
  'rounded-md px-2 py-1 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
const dangerButton =
  'rounded-md px-2 py-1 text-sm font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10'

export default function TaskRow({ task, onToggle, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false)
  const done = task.completedAt !== null
  const overdue = isOverdue(task)

  return (
    <div className="flex items-start gap-4 p-5">
      <input
        type="checkbox"
        checked={done}
        onChange={onToggle}
        aria-label={`Mark "${task.title}" as done`}
        className="mt-1 size-4 shrink-0 accent-indigo-600"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className={`font-medium wrap-break-word ${done ? `line-through ${muted}` : ''}`}>{task.title}</p>
          {task.subject && <p className={`text-sm wrap-break-word ${muted}`}>{task.subject}</p>}
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${priorityStyle[task.priority]}`}>
            {task.priority}
          </span>
          <span className={`text-sm ${overdue ? 'font-medium text-rose-600 dark:text-rose-400' : muted}`}>
            {overdue && 'Overdue: '}
            {formatDue(task.due)}
          </span>

          {confirming ? (
            <span className="flex items-center gap-1">
              <button onClick={onDelete} className={dangerButton}>
                Yes, delete
              </button>
              <button onClick={() => setConfirming(false)} className={textButton}>
                Keep
              </button>
            </span>
          ) : (
            <span className="flex items-center gap-1">
              <button onClick={onEdit} aria-label={`Edit "${task.title}"`} className={textButton}>
                Edit
              </button>
              <button
                onClick={() => setConfirming(true)}
                aria-label={`Delete "${task.title}"`}
                className={dangerButton}
              >
                Delete
              </button>
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
