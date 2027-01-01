import { useState } from 'react'
import PageHeader from '../PageHeader'
import RowActions from '../RowActions'
import StudyForm from '../StudyForm'
import StudyTimeChart from '../StudyTimeChart'
import StudyTimer from '../StudyTimer'
import { dayFromToday, formatDue, startOfWeek } from '../dates'
import { formatMinutes, totalMinutes } from '../studyTime'
import { card, muted, primaryButton } from '../styles'
import { useAddEdit } from '../useAddEdit'
import { useStudySessions } from '../useStudySessions'

const LIST_LIMIT = 10

export default function Study() {
  const { sessions, addSession, updateSession, deleteSession } = useStudySessions()
  const { adding, openAddForm, closeAddForm, editingId, startEditing, stopEditing } = useAddEdit()
  const [showAll, setShowAll] = useState(false)

  const stats = [
    { label: 'Studied today', sessions: sessions.filter((s) => s.date === dayFromToday(0)) },
    { label: 'Studied this week', sessions: sessions.filter((s) => s.date >= startOfWeek()) },
  ]

  // Newest day first, and the latest added first within a day
  const sorted = [...sessions].reverse().sort((a, b) => b.date.localeCompare(a.date))
  const visible = showAll ? sorted : sorted.slice(0, LIST_LIMIT)

  // The form stays open if saving fails, so nothing typed is lost
  async function handleAdd(values) {
    const saved = await addSession(values)
    if (saved) closeAddForm()
  }

  async function handleUpdate(id, values) {
    const saved = await updateSession(id, values)
    if (saved) stopEditing()
  }

  return (
    <>
      <PageHeader title="Study time" subtitle="How long you have studied." />

      <StudyTimer onSave={addSession} />

      <section className="mb-6 grid grid-cols-2 gap-4">
        {stats.map((s) => (
          <div key={s.label} className={`${card} p-5`}>
            <p className="text-2xl font-bold">{formatMinutes(totalMinutes(s.sessions))}</p>
            <p className={`text-sm ${muted}`}>{s.label}</p>
          </div>
        ))}
      </section>

      <StudyTimeChart sessions={sessions} />

      {adding ? (
        <section className={`${card} my-6`}>
          <StudyForm onSave={handleAdd} onCancel={closeAddForm} />
        </section>
      ) : (
        <div className="my-6 flex justify-end">
          <button onClick={openAddForm} className={primaryButton}>
            + Add study time
          </button>
        </div>
      )}

      <section className={card}>
        <h3 className="border-b border-slate-200 p-5 font-semibold dark:border-slate-800">Sessions</h3>
        {sorted.length === 0 ? (
          <p className={`p-10 text-center ${muted}`}>No study time yet. Start the timer, or add time yourself.</p>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {visible.map((s) => (
              <li key={s.id}>
                {editingId === s.id ? (
                  <StudyForm session={s} onSave={(values) => handleUpdate(s.id, values)} onCancel={stopEditing} />
                ) : (
                  <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="font-medium wrap-break-word">{s.subject || 'No subject'}</p>
                      <p className={`text-sm ${muted}`}>{formatDue(s.date)}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="text-sm font-medium">{formatMinutes(s.minutes)}</span>
                      <RowActions
                        name={s.subject || 'No subject'}
                        onEdit={() => startEditing(s.id)}
                        onDelete={() => deleteSession(s.id)}
                      />
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}

        {!showAll && sorted.length > LIST_LIMIT && (
          <button
            onClick={() => setShowAll(true)}
            className="block w-full border-t border-slate-200 p-4 text-center text-sm font-medium text-indigo-600 hover:underline dark:border-slate-800 dark:text-indigo-400"
          >
            Show all {sorted.length} sessions
          </button>
        )}
      </section>
    </>
  )
}
