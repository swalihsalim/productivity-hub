import { DataContext } from './dataContext'
import { classRows, deadlineRows, studyRows, taskRows } from './rows'
import { supabase } from './supabase'
import { useStudyTimer } from './useStudyTimer'
import { useTable } from './useTable'

// Loads everything once after login and shares it with every screen
export default function DataProvider({ userId, children }) {
  const tasks = useTable('tasks', taskRows)
  const classes = useTable('classes', classRows)
  const deadlines = useTable('deadlines', deadlineRows)
  const studySessions = useTable('study_sessions', studyRows)
  const tables = [tasks, classes, deadlines, studySessions]

  // The user's id is in the name, so people sharing a browser do not share a timer
  const studyTimer = useStudyTimer(`study-timer-${userId}`)

  const value = {
    tasks,
    classes,
    deadlines,
    studySessions,
    studyTimer,
    loaded: tables.every((t) => t.items !== null),
    loadFailed: tables.some((t) => t.items === null && t.loadFailed),
    saveFailed: tables.some((t) => t.saveFailed),
    reload: () => tables.forEach((t) => t.load()),
    dismissSaveError: () => tables.forEach((t) => t.dismissSaveError()),
    // 'local' logs out this browser only, not the user's other devices
    leave: () => supabase.auth.signOut({ scope: 'local' }),
  }

  return <DataContext value={value}>{children}</DataContext>
}
