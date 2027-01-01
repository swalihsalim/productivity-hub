import DayChart from './DayChart'
import { formatMinutes, minutesPerDay } from './studyTime'

const DAYS = 14

// Hours with one decimal, such as 1.5. Very short times show 0.1 rather than 0.
const hoursLabel = (minutes) => Math.max(0.1, Math.round(minutes / 6) / 10)

export default function StudyTimeChart({ sessions }) {
  const days = minutesPerDay(sessions, DAYS)
  const total = days.reduce((sum, day) => sum + day.value, 0)

  return (
    <DayChart
      title="Study time"
      summary={
        total === 0 ? 'Time you study will show here.' : `${formatMinutes(total)} in the last ${DAYS} days, shown in hours`
      }
      days={days}
      minScale={120}
      color="bg-indigo-500"
      formatValue={formatMinutes}
      formatLabel={hoursLabel}
    />
  )
}
