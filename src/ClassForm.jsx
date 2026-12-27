import { useState } from 'react'
import { currentWeekday, formatTime } from './dates'
import { field, primaryButton, secondaryButton } from './styles'
import { dayNames, findOverlaps } from './timetable'

// Used for both adding and editing. When editing, item holds the current values.
export default function ClassForm({ item, classes, onSave, onCancel }) {
  const [values, setValues] = useState({
    subject: item?.subject ?? '',
    day: item?.day ?? currentWeekday(),
    start: item?.start ?? '',
    end: item?.end ?? '',
    room: item?.room ?? '',
  })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const hasValidTimes = values.start !== '' && values.end > values.start
  const overlaps = hasValidTimes ? findOverlaps({ ...values, id: item?.id }, classes) : []

  function handleChange(event) {
    const { name, value } = event.target
    // A select always gives text, but day is stored as a number
    setValues({ ...values, [name]: name === 'day' ? Number(value) : value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const subject = values.subject.trim()
    if (subject === '') {
      setError('Enter a subject.')
    } else if (values.start === '' || values.end === '') {
      setError('Enter a start and end time.')
    } else if (!hasValidTimes) {
      setError('The end time must be after the start time.')
    } else {
      setError('')
      setSaving(true)
      await onSave({ ...values, subject, room: values.room.trim() })
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-5">
      <div className="grid grid-cols-2 gap-4">
        <label className="col-span-2 text-sm font-medium">
          Subject
          <input
            name="subject"
            value={values.subject}
            onChange={handleChange}
            maxLength={60}
            autoFocus
            className={field}
          />
        </label>
        <label className="min-w-0 text-sm font-medium">
          Day
          <select name="day" value={values.day} onChange={handleChange} className={field}>
            {dayNames.map((name, i) => (
              <option key={name} value={i + 1}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className="min-w-0 text-sm font-medium">
          Room (optional)
          <input name="room" value={values.room} onChange={handleChange} maxLength={40} className={field} />
        </label>
        <label className="min-w-0 text-sm font-medium">
          Start time
          <input type="time" name="start" value={values.start} onChange={handleChange} className={field} />
        </label>
        <label className="min-w-0 text-sm font-medium">
          End time
          <input type="time" name="end" value={values.end} onChange={handleChange} className={field} />
        </label>
      </div>

      {overlaps.length > 0 && (
        <p role="status" className="mt-4 text-sm wrap-break-word text-amber-700 dark:text-amber-300">
          Overlaps with{' '}
          {overlaps.map((c) => `${c.subject} (${formatTime(c.start)} to ${formatTime(c.end)})`).join(', ')}. You can
          still save it.
        </p>
      )}
      {error && (
        <p role="alert" className="mt-4 text-sm text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}

      <div className="mt-5 flex gap-3">
        <button type="submit" disabled={saving} className={`${primaryButton} disabled:opacity-60`}>
          Save class
        </button>
        <button type="button" onClick={onCancel} className={secondaryButton}>
          Cancel
        </button>
      </div>
    </form>
  )
}
