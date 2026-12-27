import { useState } from 'react'
import { useSearchParams } from 'react-router'
import PageHeader from '../PageHeader'
import TaskForm from '../TaskForm'
import TaskRow from '../TaskRow'
import { isOverdue } from '../dates'
import { card, muted, primaryButton } from '../styles'
import { useTasks } from '../useTasks'

const filters = [
  { label: 'All', test: () => true },
  { label: 'To do', test: (task) => !task.completedAt },
  { label: 'Overdue', test: isOverdue },
  { label: 'Done', test: (task) => task.completedAt !== null },
]

const priorityOrder = { High: 0, Medium: 1, Low: 2 }

// Unfinished tasks first, by due date and then priority. Finished tasks last, newest first.
function compareTasks(a, b) {
  if (a.completedAt && b.completedAt) return b.completedAt.localeCompare(a.completedAt)
  if (a.completedAt) return 1
  if (b.completedAt) return -1
  if (a.due !== b.due) {
    if (a.due === '') return 1
    if (b.due === '') return -1
    return a.due < b.due ? -1 : 1
  }
  return priorityOrder[a.priority] - priorityOrder[b.priority]
}

export default function Tasks() {
  const { tasks, addTask, updateTask, deleteTask } = useTasks()
  const [filter, setFilter] = useState('All')
  const [priority, setPriority] = useState('Any')
  const [editingId, setEditingId] = useState(null)

  // The add form is open when the address is /tasks?add=1, so the dashboard can link to it
  const [searchParams, setSearchParams] = useSearchParams()
  const adding = searchParams.has('add')

  const matchesPriority = (task) => priority === 'Any' || task.priority === priority
  const { test } = filters.find((f) => f.label === filter)
  const visible = tasks.filter((task) => test(task) && matchesPriority(task)).sort(compareTasks)

  function openAddForm() {
    setEditingId(null)
    setSearchParams({ add: '1' })
  }

  function closeAddForm() {
    setSearchParams({}, { replace: true })
  }

  function handleAdd(values) {
    addTask(values)
    // Clear the filters so the new task is always visible
    setFilter('All')
    setPriority('Any')
    closeAddForm()
  }

  function handleEdit(id) {
    if (adding) closeAddForm()
    setEditingId(id)
  }

  function handleUpdate(id, values) {
    updateTask(id, values)
    setEditingId(null)
  }

  function handleToggle(task) {
    updateTask(task.id, { completedAt: task.completedAt ? null : new Date().toISOString() })
  }

  return (
    <>
      <PageHeader title="Tasks" subtitle="Everything you need to get done." />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {filters.map((f) => (
            <button
              key={f.label}
              onClick={() => setFilter(f.label)}
              aria-pressed={filter === f.label}
              className={`rounded-lg px-3 py-2 text-sm font-medium ${
                filter === f.label
                  ? 'bg-slate-200 text-slate-900 dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              {f.label} ({tasks.filter((task) => f.test(task) && matchesPriority(task)).length})
            </button>
          ))}
          <select
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            aria-label="Filter by priority"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-base md:text-sm dark:border-slate-700 dark:bg-slate-900 dark:scheme-dark"
          >
            <option value="Any">Any priority</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>

        {!adding && (
          <button onClick={openAddForm} className={primaryButton}>
            + Add task
          </button>
        )}
      </div>

      {adding && (
        <section className={`${card} mb-4`}>
          <TaskForm onSave={handleAdd} onCancel={closeAddForm} />
        </section>
      )}

      <section className={card}>
        {visible.length === 0 ? (
          <p className={`p-10 text-center ${muted}`}>
            {tasks.length === 0 ? 'No tasks yet. Add your first one.' : 'No tasks match these filters.'}
          </p>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {visible.map((task) => (
              <li key={task.id}>
                {editingId === task.id ? (
                  <TaskForm
                    task={task}
                    onSave={(values) => handleUpdate(task.id, values)}
                    onCancel={() => setEditingId(null)}
                  />
                ) : (
                  <TaskRow
                    task={task}
                    onToggle={() => handleToggle(task)}
                    onEdit={() => handleEdit(task.id)}
                    onDelete={() => deleteTask(task.id)}
                  />
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
