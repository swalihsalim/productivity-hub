import { useState } from 'react'

const textButton =
  'rounded-md px-2 py-1 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
const dangerButton =
  'rounded-md px-2 py-1 text-sm font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10'

// Edit and Delete buttons. Delete asks for a second click before it removes anything.
export default function RowActions({ name, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false)

  if (confirming) {
    return (
      <span className="flex items-center gap-1">
        <button onClick={onDelete} className={dangerButton}>
          Yes, delete
        </button>
        <button onClick={() => setConfirming(false)} className={textButton}>
          Keep
        </button>
      </span>
    )
  }

  return (
    <span className="flex items-center gap-1">
      <button onClick={onEdit} aria-label={`Edit "${name}"`} className={textButton}>
        Edit
      </button>
      <button onClick={() => setConfirming(true)} aria-label={`Delete "${name}"`} className={dangerButton}>
        Delete
      </button>
    </span>
  )
}
