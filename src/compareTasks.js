const priorityOrder = { High: 0, Medium: 1, Low: 2 }

// Unfinished tasks first, by due date and then priority. Finished tasks last, newest first.
export function compareTasks(a, b) {
  if (a.completedAt && b.completedAt) return b.completedAt.localeCompare(a.completedAt)
  if (a.completedAt) return 1
  if (b.completedAt) return -1
  if (a.due !== b.due) {
    if (a.due === '') return 1
    if (b.due === '') return -1
    return a.due < b.due ? -1 : 1
  }
  return priorityOrder[a.priority] - priorityOrder[b.priority]
}
