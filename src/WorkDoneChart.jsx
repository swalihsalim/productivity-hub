import { completedPerDay, dayFromToday, formatDate } from './dates'
import { card, muted } from './styles'

const DAYS = 14

// The tallest bar stands for at least this many tasks, so one task does not fill the graph
const MIN_SCALE = 4

const countText = (count) => (count === 1 ? '1 task' : `${count} tasks`)

export default function WorkDoneChart({ tasks }) {
  const days = completedPerDay(tasks, DAYS)
  const total = days.reduce((sum, day) => sum + day.count, 0)
  const scale = Math.max(MIN_SCALE, ...days.map((day) => day.count))

  return (
    <section className={`${card} mb-10 p-5`}>
      <h3 className="font-semibold">Work done</h3>
      <p className={`text-sm ${muted}`}>
        {total === 0
          ? 'Complete a task and it will show here.'
          : `${countText(total)} completed in the last ${DAYS} days`}
      </p>

      <ol className="mt-5 flex gap-1 sm:gap-2">
        {days.map(({ date, count }) => {
          const weekday = formatDate(date)[0] // "Wed 30 Dec" gives "W"
          const isToday = date === dayFromToday(0)

          return (
            <li key={date} title={`${formatDate(date)}: ${countText(count)}`} className="min-w-0 flex-1 text-center text-xs">
              {/* Screen readers get this sentence instead of the bar */}
              <span className="sr-only">{`${formatDate(date)}: ${countText(count)}`}</span>
              <div aria-hidden="true">
                <div className="flex h-32 flex-col items-center justify-end border-b border-slate-200 dark:border-slate-700">
                  {count > 0 && (
                    <>
                      <span className="mb-1 font-medium">{count}</span>
                      <div
                        className="w-full max-w-6 rounded-t bg-emerald-600"
                        style={{ height: `${(count / scale) * 80}%` }}
                      />
                    </>
                  )}
                </div>
                <p className={`mt-2 ${isToday ? 'font-bold' : muted}`}>
                  {weekday}
                  <br />
                  {Number(date.slice(-2))}
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
