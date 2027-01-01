// Dates are kept as 'YYYY-MM-DD' text, which sorts and compares correctly.
// toISOString() is avoided because it gives the UTC date, which can be a day off.
export function toDateText(date) {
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
export function startOfWeek() {
  const daysSinceMonday = (new Date().getDay() + 6) % 7
  return dayFromToday(-daysSinceMonday)
}

export function isCompletedThisWeek(task) {
  return Boolean(task.completedAt) && toDateText(new Date(task.completedAt)) >= startOfWeek()
}

// The dates of the last few days, oldest first and ending today
export function lastDays(numberOfDays) {
  return Array.from({ length: numberOfDays }, (_, i) => dayFromToday(i - numberOfDays + 1))
}

// Gives [{ date, value }] for the last few days, with value as the number of tasks completed
export function completedPerDay(tasks, numberOfDays) {
  const completedDates = tasks
    .filter((task) => task.completedAt)
    .map((task) => toDateText(new Date(task.completedAt)))

  return lastDays(numberOfDays).map((date) => ({
    date,
    value: completedDates.filter((d) => d === date).length,
  }))
}

// Example: 'Wed 30 Dec', with the year added when it is not this year
export function formatDate(dateText) {
  const [year, month, day] = dateText.split('-').map(Number)
  const options = { weekday: 'short', day: 'numeric', month: 'short' }
  if (year !== new Date().getFullYear()) options.year = 'numeric'
  return new Date(year, month - 1, day).toLocaleDateString('en-GB', options)
}

export function formatDue(due) {
  if (due === '') return 'No date'
  if (due === dayFromToday(0)) return 'Today'
  if (due === dayFromToday(1)) return 'Tomorrow'
  if (due === dayFromToday(-1)) return 'Yesterday'
  return formatDate(due)
}

// Date.parse reads both dates as midnight UTC, so every day is exactly 24 hours apart
export function daysUntil(dateText) {
  const msPerDay = 24 * 60 * 60 * 1000
  return (Date.parse(dateText) - Date.parse(dayFromToday(0))) / msPerDay
}

export function formatDaysLeft(dateText) {
  const days = daysUntil(dateText)
  if (days === 0) return 'Today'
  if (days === 1) return 'Tomorrow'
  if (days === -1) return 'Yesterday'
  return days > 0 ? `${days} days left` : `${-days} days ago`
}

// Monday is 1 and Sunday is 7
export function currentWeekday() {
  return new Date().getDay() || 7
}

export function greeting() {
  const hour = new Date().getHours()
  if (hour >= 5 && hour < 12) return 'Good morning'
  if (hour >= 12 && hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export function formatTime(time) {
  const [hours, minutes] = time.split(':')
  const suffix = hours < 12 ? 'am' : 'pm'
  return `${hours % 12 || 12}:${minutes} ${suffix}`
}
