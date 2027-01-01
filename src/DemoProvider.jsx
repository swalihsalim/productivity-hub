import { useState } from 'react'
import { DataContext } from './dataContext'
import { demoClasses, demoDeadlines, demoStudySessions, demoTasks } from './demoData'
import { useStudyTimer } from './useStudyTimer'

// Works like useTable, but keeps everything in memory and never contacts the database
function useDemoList(sampleItems) {
  const [items, setItems] = useState(sampleItems)

  // These are async and return true to match useTable, so the screens cannot tell the difference
  async function addItem(values) {
    setItems((list) => [...list, { ...values, id: crypto.randomUUID() }])
    return true
  }

  async function updateItem(id, changes) {
    setItems((list) => list.map((item) => (item.id === id ? { ...item, ...changes } : item)))
    return true
  }

  async function deleteItem(id) {
    setItems((list) => list.filter((item) => item.id !== id))
    return true
  }

  return { items, addItem, updateItem, deleteItem }
}

export default function DemoProvider({ onLeave, children }) {
  const value = {
    tasks: useDemoList(demoTasks),
    classes: useDemoList(demoClasses),
    deadlines: useDemoList(demoDeadlines),
    studySessions: useDemoList(demoStudySessions),
    studyTimer: useStudyTimer(),
    loaded: true,
    isDemo: true,
    leave: onLeave,
  }

  return <DataContext value={value}>{children}</DataContext>
}
