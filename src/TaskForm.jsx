import { useState } from 'react'
import { primaryButton } from './styles'

const emptyTask = { title: '', subject: '', priority: 'Medium', due: '' }

const field =
  'mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base font-normal md:text-sm dark:border-slate-700 dark:bg-slate-800 dark:scheme-dark'

// Used for both adding and editing. When editing, task holds the current values.
export default function TaskForm({ task = emptyTask, onSave, onCancel }) {
  const [values, setValues] = useState({
    title: task.title,
    subject: task.subject,
    priority: task.priority,
    due: task.due,
  })
  const [error, setError] = useState('')

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const title = values.title.trim()
    if (title === '') {
      setError('Enter a title for the task.')
      return
    }
    onSave({ ...values, title, subject: values.subject.trim() })
  }

  return (
    <form onSubmit={handleSubmit} className="p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium sm:col-span-2">
          Title
          <input name="title" value={values.title} onChange={handleChange} maxLength={120} autoFocus className={field} />
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          Subject (optional)
          <input name="subject" value={values.subject} onChange={handleChange} maxLength={60} className={field} />
        </label>
        <label className="text-sm font-medium">
          Priority
          <select name="priority" value={values.priority} onChange={handleChange} className={field}>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </label>
        <label className="text-sm font-medium">
          Due date (optional)
          <input type="date" name="due" value={values.due} onChange={handleChange} className={field} />
        </label>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}

      <div className="mt-5 flex gap-3">
        <button type="submit" className={primaryButton}>
          Save task
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
