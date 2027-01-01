import { useContext, useEffect, useState } from 'react'
import { DataContext } from './dataContext'
import { toDateText } from './dates'
import { MAX_MINUTES } from './studyTime'
import { card, field, muted, primaryButton, secondaryButton } from './styles'

// Example: '1:05:09'
function formatClock(milliseconds) {
  const seconds = Math.max(0, Math.floor(milliseconds / 1000))
  const twoDigits = (number) => String(number).padStart(2, '0')
  return `${Math.floor(seconds / 3600)}:${twoDigits(Math.floor(seconds / 60) % 60)}:${twoDigits(seconds % 60)}`
}

function Clock({ startedAt }) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <p role="timer" className="text-3xl font-bold tabular-nums">
      {formatClock(now - startedAt)}
    </p>
  )
}

export default function StudyTimer({ onSave }) {
  const { timer, start, clear } = useContext(DataContext).studyTimer
  const [subject, setSubject] = useState('')
  const [saving, setSaving] = useState(false)

  function handleStart(event) {
    event.preventDefault()
    start(subject.trim())
    setSubject('')
  }

  // The timer keeps running if saving fails, so no study time is lost
  async function handleStop() {
    const minutes = Math.round((Date.now() - timer.startedAt) / 60000)
    setSaving(true)
    const saved = await onSave({
      subject: timer.subject,
      date: toDateText(new Date(timer.startedAt)),
      minutes: Math.min(Math.max(minutes, 1), MAX_MINUTES),
    })
    setSaving(false)
    if (saved) clear()
  }

  if (!timer) {
    return (
      <form onSubmit={handleStart} className={`${card} mb-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-end`}>
        <label className="flex-1 text-sm font-medium">
          What are you studying? (optional)
          <input
            name="timerSubject"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            maxLength={60}
            className={field}
          />
        </label>
        <button type="submit" className={primaryButton}>
          Start timer
        </button>
      </form>
    )
  }

  return (
    <section className={`${card} mb-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between`}>
      <div className="min-w-0">
        <p className={`text-sm wrap-break-word ${muted}`}>Studying{timer.subject && ` ${timer.subject}`}</p>
        <Clock startedAt={timer.startedAt} />
      </div>
      <div className="flex shrink-0 gap-3">
        <button onClick={handleStop} disabled={saving} className={`${primaryButton} disabled:opacity-60`}>
          Stop and save
        </button>
        <button onClick={clear} disabled={saving} className={secondaryButton}>
          Discard
        </button>
      </div>
    </section>
  )
}
