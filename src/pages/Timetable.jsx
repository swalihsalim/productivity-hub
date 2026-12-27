import { useState } from 'react'
import { useSearchParams } from 'react-router'
import ClassForm from '../ClassForm'
import PageHeader from '../PageHeader'
import RowActions from '../RowActions'
import { currentWeekday, formatTime } from '../dates'
import { card, muted, primaryButton } from '../styles'
import { dayNames, findOverlaps } from '../timetable'
import { useClasses } from '../useClasses'

export default function Timetable() {
  const { classes, addClass, updateClass, deleteClass } = useClasses()
  const [editingId, setEditingId] = useState(null)

  // The add form is open when the address is /timetable?add=1
  const [searchParams, setSearchParams] = useSearchParams()
  const adding = searchParams.has('add')

  // Saturday and Sunday appear only when they have classes
  const days = dayNames
    .map((name, i) => ({
      name,
      number: i + 1,
      classes: classes.filter((c) => c.day === i + 1).sort((a, b) => a.start.localeCompare(b.start)),
    }))
    .filter((day) => day.number <= 5 || day.classes.length > 0)

  function openAddForm() {
    setEditingId(null)
    setSearchParams({ add: '1' })
  }

  function closeAddForm() {
    setSearchParams({}, { replace: true })
  }

  function handleAdd(values) {
    addClass(values)
    closeAddForm()
  }

  function handleEdit(id) {
    if (adding) closeAddForm()
    setEditingId(id)
  }

  function handleUpdate(id, values) {
    updateClass(id, values)
    setEditingId(null)
  }

  return (
    <>
      <PageHeader title="Timetable" subtitle="Your classes for the week." />

      {adding ? (
        <section className={`${card} mb-4`}>
          <ClassForm classes={classes} onSave={handleAdd} onCancel={closeAddForm} />
        </section>
      ) : (
        <div className="mb-4 flex justify-end">
          <button onClick={openAddForm} className={primaryButton}>
            + Add class
          </button>
        </div>
      )}

      <div className="grid items-start gap-4 lg:grid-cols-2">
        {days.map((day) => (
          <section key={day.number} className={`${card} min-w-0`}>
            <div className="flex items-center justify-between border-b border-slate-200 p-5 dark:border-slate-800">
              <h3 className="font-semibold">{day.name}</h3>
              {day.number === currentWeekday() && (
                <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                  Today
                </span>
              )}
            </div>

            {day.classes.length === 0 ? (
              <p className={`p-5 text-sm ${muted}`}>No classes</p>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {day.classes.map((c) => (
                  <li key={c.id}>
                    {editingId === c.id ? (
                      <ClassForm
                        item={c}
                        classes={classes}
                        onSave={(values) => handleUpdate(c.id, values)}
                        onCancel={() => setEditingId(null)}
                      />
                    ) : (
                      <div className="flex items-center gap-3 p-5">
                        <div className="min-w-0 flex-1">
                          <p className="font-medium wrap-break-word">{c.subject}</p>
                          <p className={`text-sm wrap-break-word ${muted}`}>
                            {formatTime(c.start)} to {formatTime(c.end)}
                            {c.room && `, ${c.room}`}
                          </p>
                          {findOverlaps(c, classes).length > 0 && (
                            <p className="text-sm font-medium text-amber-700 dark:text-amber-300">
                              Overlaps another class
                            </p>
                          )}
                        </div>
                        <RowActions name={c.subject} onEdit={() => handleEdit(c.id)} onDelete={() => deleteClass(c.id)} />
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </>
  )
}
