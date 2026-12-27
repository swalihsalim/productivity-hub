// Dates are kept as 'YYYY-MM-DD' text, which sorts and compares correctly.
// toISOString() is avoided because it gives the UTC date, which can be a day off.
function toDateText(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function dayFromToday(offset) {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  return toDateText(date)
}

export function isOverdue(task) {
  return !task.completedAt && task.due !== '' && task.due < dayFromToday(0)
}

// Weeks start on Monday. getDay() counts from Sunday, so it is shifted by one.
export function isCompletedThisWeek(task) {
  if (!task.completedAt) return false
  const daysSinceMonday = (new Date().getDay() + 6) % 7
  return toDateText(new Date(task.completedAt)) >= dayFromToday(-daysSinceMonday)
}

export function formatDue(due) {
  if (due === '') return 'No date'
  if (due === dayFromToday(0)) return 'Today'
  if (due === dayFromToday(1)) return 'Tomorrow'
  if (due === dayFromToday(-1)) return 'Yesterday'

  const [year, month, day] = due.split('-').map(Number)
  const options = { weekday: 'short', day: 'numeric', month: 'short' }
  if (year !== new Date().getFullYear()) options.year = 'numeric'
  return new Date(year, month - 1, day).toLocaleDateString('en-GB', options)
}
