import { useCallback, useEffect, useRef, useState } from 'react'
import { supabase } from './supabase'

// Loads one database table and saves changes to it.
// The database rules make sure only the logged-in user's rows come back.
// fromRow turns a database row into an app item, and toRow does the opposite.
export function useTable(table, { fromRow, toRow }) {
  const [items, setItems] = useState(null) // null until the first load finishes
  const [loadFailed, setLoadFailed] = useState(false)
  const [saveFailed, setSaveFailed] = useState(false)

  // Goes up with every change, so a slow load cannot overwrite something newer
  const version = useRef(0)

  const load = useCallback(() => {
    const startedAt = version.current
    supabase
      .from(table)
      .select('*')
      .order('created_at')
      .then(({ data, error }) => {
        if (error) console.error(`Loading ${table} failed:`, error.message)
        setLoadFailed(Boolean(error))
        if (!error && startedAt === version.current) setItems(data.map(fromRow))
      })
  }, [table, fromRow])

  // Load at the start, and again when the user comes back to this tab,
  // so changes made on another device or tab appear
  useEffect(() => {
    load()
    const refresh = () => {
      if (document.visibilityState === 'visible') load()
    }
    document.addEventListener('visibilitychange', refresh)
    return () => document.removeEventListener('visibilitychange', refresh)
  }, [load])

  // Runs one database change, then updates the screen only if it worked.
  // Returns true or false so a form knows whether it can close.
  async function save(request, updateItems) {
    version.current += 1
    const { data, error } = await request
    version.current += 1
    if (error) console.error(`Saving to ${table} failed:`, error.message)
    setSaveFailed(Boolean(error))
    if (!error) setItems((list) => updateItems(list, data))
    return !error
  }

  function addItem(values) {
    return save(supabase.from(table).insert(toRow(values)).select().single(), (list, row) => [...list, fromRow(row)])
  }

  function updateItem(id, changes) {
    return save(supabase.from(table).update(toRow(changes)).eq('id', id).select().single(), (list, row) =>
      list.map((item) => (item.id === id ? fromRow(row) : item)),
    )
  }

  function deleteItem(id) {
    return save(supabase.from(table).delete().eq('id', id), (list) => list.filter((item) => item.id !== id))
  }

  const dismissSaveError = () => setSaveFailed(false)

  return { items, loadFailed, saveFailed, dismissSaveError, load, addItem, updateItem, deleteItem }
}
