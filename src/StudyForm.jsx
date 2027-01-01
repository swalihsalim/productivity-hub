import { useState } from 'react'
import { dayFromToday } from './dates'
import { MAX_MINUTES } from './studyTime'
import { field, primaryButton, secondaryButton } from './styles'

// Used for both adding and editing. When editing, session holds the current values.
export default function StudyForm({ session, onSave, onCancel }) {
  const [values, setValues] = useState({
    subject: session?.subject ?? '',
    date: session?.date ?? dayFromToday(0),
    hours: session ? String(Math.floor(session.minutes / 60)) : '',
    minutes: session ? String(session.minutes % 60) : '',
  })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    // An empty box counts as 0
    const total = Number(values.hours) * 60 + Number(values.minutes)
    if (values.date === '') {
      setError('Enter a date.')
    } else if (values.date > dayFromToday(0)) {
      setError('The date cannot be in the future.')
    } else if (!Number.isInteger(total) || total < 1 || total > MAX_MINUTES) {
      setError('Enter a time between 1 minute and 24 hours.')
    } else {
      setError('')
      setSaving(true)
      await onSave({ subject: values.subject.trim(), date: values.date, minutes: total })
      setSaving(false)
    }
  }

  return (
    // noValidate shows our own messages instead of the browser's
    <form onSubmit={handleSubmit} noValidate className="p-5">
      <div className="grid gap-4 sm:grid-cols-4">
        <label className="text-sm font-medium sm:col-span-4">
          Subject (optional)
          <input name="subject" value={values.subject} onChange={handleChange} maxLength={60} autoFocus className={field} />
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          Date
          <input
            type="date"
            name="date"
            value={values.date}
            onChange={handleChange}
            max={dayFromToday(0)}
            className={field}
          />
        </label>
        <label className="text-sm font-medium">
          Hours
          <input type="number" name="hours" value={values.hours} onChange={handleChange} min="0" max="24" className={field} />
        </label>
        <label className="text-sm font-medium">
          Minutes
          <input type="number" name="minutes" value={values.minutes} onChange={handleChange} min="0" className={field} />
        </label>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}

      <div className="mt-5 flex gap-3">
        <button type="submit" disabled={saving} className={`${primaryButton} disabled:opacity-60`}>
          Save study time
        </button>
        <button type="button" onClick={onCancel} className={secondaryButton}>
          Cancel
        </button>
      </div>
    </form>
  )
}
