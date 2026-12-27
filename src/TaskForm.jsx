import { useState } from 'react'
import { field, primaryButton, secondaryButton } from './styles'

const emptyTask = { title: '', subject: '', priority: 'Medium', due: '' }

// Used for both adding and editing. When editing, task holds the current values.
export default function TaskForm({ task = emptyTask, onSave, onCancel }) {
  const [values, setValues] = useState({
    title: task.title,
    subject: task.subject,
    priority: task.priority,
    due: task.due,
  })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const title = values.title.trim()
    if (title === '') {
      setError('Enter a title for the task.')
      return
    }
    setError('')
    setSaving(true)
    await onSave({ ...values, title, subject: values.subject.trim() })
    setSaving(false)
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
        <button type="submit" disabled={saving} className={`${primaryButton} disabled:opacity-60`}>
          Save task
        </button>
        <button type="button" onClick={onCancel} className={secondaryButton}>
          Cancel
        </button>
      </div>
    </form>
  )
}
