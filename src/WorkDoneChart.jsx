import DayChart from './DayChart'
import { completedPerDay } from './dates'

const DAYS = 14

const countText = (count) => (count === 1 ? '1 task' : `${count} tasks`)

export default function WorkDoneChart({ tasks }) {
  const days = completedPerDay(tasks, DAYS)
  const total = days.reduce((sum, day) => sum + day.value, 0)

  return (
    <DayChart
      title="Work done"
      summary={
        total === 0 ? 'Complete a task and it will show here.' : `${countText(total)} completed in the last ${DAYS} days`
      }
      days={days}
      minScale={4}
      color="bg-emerald-600"
      formatValue={countText}
      formatLabel={(count) => count}
    />
  )
}
