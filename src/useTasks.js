import { useEffect, useState } from 'react'

// All reading and saving of tasks happens in this file.
// A task is { id, title, subject, priority, due, completedAt }.
// due is 'YYYY-MM-DD' or '', and completedAt is null until the task is done.
const STORAGE_KEY = 'tasks'

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks)

  // The browser sends this event when another tab changes localStorage
  useEffect(() => {
    const refresh = () => setTasks(loadTasks())
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [])

  function change(update) {
    const next = update(loadTasks())
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setTasks(next)
  }

  function addTask(values) {
    change((list) => [...list, { ...values, id: crypto.randomUUID(), completedAt: null }])
  }

  function updateTask(id, changes) {
    change((list) => list.map((task) => (task.id === id ? { ...task, ...changes } : task)))
  }

  function deleteTask(id) {
    change((list) => list.filter((task) => task.id !== id))
  }

  return { tasks, addTask, updateTask, deleteTask }
}
