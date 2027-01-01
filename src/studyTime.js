import { lastDays } from './dates'

export const MAX_MINUTES = 24 * 60

export const totalMinutes = (sessions) => sessions.reduce((sum, session) => sum + session.minutes, 0)

// Examples: '45 min', '2 h', '1 h 30 min'
export function formatMinutes(minutes) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest} min`
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`
}

// Gives [{ date, value }] for the last few days, with value in minutes
export function minutesPerDay(sessions, numberOfDays) {
  return lastDays(numberOfDays).map((date) => ({
    date,
    value: totalMinutes(sessions.filter((session) => session.date === date)),
  }))
}
