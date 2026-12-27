import DeadlineForm from '../DeadlineForm'
import PageHeader from '../PageHeader'
import RowActions from '../RowActions'
import { daysUntil, formatDate, formatDaysLeft } from '../dates'
import { card, muted, primaryButton } from '../styles'
import { useAddEdit } from '../useAddEdit'
import { useDeadlines } from '../useDeadlines'

function daysLeftStyle(days) {
  if (days < 0) return 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
  if (days <= 3) return 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300'
  if (days <= 7) return 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300'
  return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
}

export default function Deadlines() {
  const { deadlines, addDeadline, updateDeadline, deleteDeadline } = useDeadlines()
  const { adding, openAddForm, closeAddForm, editingId, startEditing, stopEditing } = useAddEdit()

  // Nearest date first. Past deadlines are reversed so the most recent is on top.
  const sorted = [...deadlines].sort((a, b) => a.date.localeCompare(b.date))
  const upcoming = sorted.filter((d) => daysUntil(d.date) >= 0)
  const past = sorted.filter((d) => daysUntil(d.date) < 0).reverse()

  // The form stays open if saving fails, so nothing typed is lost
  async function handleAdd(values) {
    const saved = await addDeadline(values)
    if (!saved) return
    closeAddForm()
  }

  async function handleUpdate(id, values) {
    const saved = await updateDeadline(id, values)
    if (saved) stopEditing()
  }

  const renderList = (list) => (
    <ul className="divide-y divide-slate-100 dark:divide-slate-800">
      {list.map((d) => (
        <li key={d.id}>
          {editingId === d.id ? (
            <DeadlineForm deadline={d} onSave={(values) => handleUpdate(d.id, values)} onCancel={stopEditing} />
          ) : (
            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-medium wrap-break-word">{d.title}</p>
                <p className={`text-sm wrap-break-word ${muted}`}>
                  {d.type}
                  {d.subject && `, ${d.subject}`}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${daysLeftStyle(daysUntil(d.date))}`}
                >
                  {formatDaysLeft(d.date)}
                </span>
                <span className={`text-sm ${muted}`}>{formatDate(d.date)}</span>
                <RowActions
                  name={d.title}
                  onEdit={() => startEditing(d.id)}
                  onDelete={() => deleteDeadline(d.id)}
                />
              </div>
            </div>
          )}
        </li>
      ))}
    </ul>
  )

  return (
    <>
      <PageHeader title="Deadlines" subtitle="What is due, and when." />

      {adding ? (
        <section className={`${card} mb-4`}>
          <DeadlineForm onSave={handleAdd} onCancel={closeAddForm} />
        </section>
      ) : (
        <div className="mb-4 flex justify-end">
          <button onClick={openAddForm} className={primaryButton}>
            + Add deadline
          </button>
        </div>
      )}

      <section className={card}>
        <h3 className="border-b border-slate-200 p-5 font-semibold dark:border-slate-800">Upcoming</h3>
        {upcoming.length === 0 ? (
          <p className={`p-10 text-center ${muted}`}>
            {deadlines.length === 0 ? 'No deadlines yet. Add your first one.' : 'Nothing coming up.'}
          </p>
        ) : (
          renderList(upcoming)
        )}
      </section>

      {past.length > 0 && (
        <section className={`${card} mt-6`}>
          <h3 className="border-b border-slate-200 p-5 font-semibold dark:border-slate-800">Past</h3>
          {renderList(past)}
        </section>
      )}
    </>
  )
}
