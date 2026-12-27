import { useState } from 'react'
import { field, primaryButton, secondaryButton } from './styles'

const types = ['Assignment', 'Exam', 'Project', 'Other']

// Used for both adding and editing. When editing, deadline holds the current values.
export default function DeadlineForm({ deadline, onSave, onCancel }) {
  const [values, setValues] = useState({
    title: deadline?.title ?? '',
    subject: deadline?.subject ?? '',
    type: deadline?.type ?? 'Assignment',
    date: deadline?.date ?? '',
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
      setError('Enter a title for the deadline.')
    } else if (values.date === '') {
      setError('Enter a date.')
    } else {
      setError('')
      setSaving(true)
      await onSave({ ...values, title, subject: values.subject.trim() })
      setSaving(false)
    }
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
          Type
          <select name="type" value={values.type} onChange={handleChange} className={field}>
            {types.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium">
          Date
          <input type="date" name="date" value={values.date} onChange={handleChange} className={field} />
        </label>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}

      <div className="mt-5 flex gap-3">
        <button type="submit" disabled={saving} className={`${primaryButton} disabled:opacity-60`}>
          Save deadline
        </button>
        <button type="button" onClick={onCancel} className={secondaryButton}>
          Cancel
        </button>
      </div>
    </form>
  )
}
