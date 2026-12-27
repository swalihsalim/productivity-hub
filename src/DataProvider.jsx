import { DataContext } from './dataContext'
import { classRows, deadlineRows, taskRows } from './rows'
import { useTable } from './useTable'

// Loads everything once after login and shares it with every screen
export default function DataProvider({ children }) {
  const tasks = useTable('tasks', taskRows)
  const classes = useTable('classes', classRows)
  const deadlines = useTable('deadlines', deadlineRows)
  const tables = [tasks, classes, deadlines]

  const value = {
    tasks,
    classes,
    deadlines,
    loaded: tables.every((t) => t.items !== null),
    loadFailed: tables.some((t) => t.items === null && t.loadFailed),
    saveFailed: tables.some((t) => t.saveFailed),
    reload: () => tables.forEach((t) => t.load()),
    dismissSaveError: () => tables.forEach((t) => t.dismissSaveError()),
  }

  return <DataContext value={value}>{children}</DataContext>
}
