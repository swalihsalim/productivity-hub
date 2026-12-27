import { useState } from 'react'
import { useLocation, useSearchParams } from 'react-router'

// Tracks which form is open on a screen. Only one can be open at a time.
// The add form is open when the address ends in ?add=1, so other screens can link to it.
export function useAddEdit() {
  const [editingId, setEditingId] = useState(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const adding = searchParams.has('add')
  const { pathname } = useLocation()

  function openAddForm() {
    setEditingId(null)
    setSearchParams({ add: '1' })
  }

  function closeAddForm() {
    // Saving takes a moment. If the user has moved to another screen, leave them there.
    if (window.location.pathname !== pathname) return
    setSearchParams({}, { replace: true })
  }

  function startEditing(id) {
    if (adding) closeAddForm()
    setEditingId(id)
  }

  function stopEditing() {
    setEditingId(null)
  }

  return { adding, openAddForm, closeAddForm, editingId, startEditing, stopEditing }
}
