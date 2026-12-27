import RowActions from './RowActions'
import { formatDue, isOverdue } from './dates'
import { muted, priorityStyle } from './styles'

export default function TaskRow({ task, onToggle, onEdit, onDelete }) {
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

          <RowActions name={task.title} onEdit={onEdit} onDelete={onDelete} />
        </div>
      </div>
    </div>
  )
}
