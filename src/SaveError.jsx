import { useContext } from 'react'
import { DataContext } from './dataContext'

// Stays above the phone menu so it is visible wherever the user has scrolled to
export default function SaveError() {
  const { saveFailed, dismissSaveError } = useContext(DataContext)
  if (!saveFailed) return null

  return (
    <div
      role="alert"
      className="fixed inset-x-4 bottom-20 z-10 flex items-center justify-between gap-4 rounded-lg bg-rose-700 p-4 text-sm font-medium text-white shadow-lg md:left-auto md:right-6 md:bottom-6 md:w-96"
    >
      That change was not saved. Check your connection and try again.
      <button onClick={dismissSaveError} className="shrink-0 underline">
        Dismiss
      </button>
    </div>
  )
}
