import { useEffect, useState } from 'react'

// All reading and saving of data happens in this file.
// Each list (tasks, classes) is kept in localStorage under its own name.
function load(name) {
  try {
    const saved = JSON.parse(localStorage.getItem(name))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export function useSavedList(name) {
  const [items, setItems] = useState(() => load(name))

  // The browser sends this event when another tab changes localStorage
  useEffect(() => {
    const refresh = () => setItems(load(name))
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [name])

  function change(update) {
    const next = update(load(name))
    localStorage.setItem(name, JSON.stringify(next))
    setItems(next)
  }

  function addItem(values) {
    change((list) => [...list, { ...values, id: crypto.randomUUID() }])
  }

  function updateItem(id, changes) {
    change((list) => list.map((item) => (item.id === id ? { ...item, ...changes } : item)))
  }

  function deleteItem(id) {
    change((list) => list.filter((item) => item.id !== id))
  }

  return { items, addItem, updateItem, deleteItem }
}
