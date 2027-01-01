import { dayFromToday, formatDate } from './dates'
import { card, muted } from './styles'

// A graph with one bar per day. days is [{ date, value }], oldest first.
// minScale is the smallest value a full-height bar can stand for, so one small value does not fill the graph.
// formatValue gives the full text for a value, and formatLabel gives the short one above its bar.
export default function DayChart({ title, summary, days, minScale, color, formatValue, formatLabel }) {
  const scale = Math.max(minScale, ...days.map((day) => day.value))

  return (
    <section className={`${card} p-5`}>
      <h3 className="font-semibold">{title}</h3>
      <p className={`text-sm ${muted}`}>{summary}</p>

      <ol className="mt-5 flex gap-1 sm:gap-2">
        {days.map(({ date, value }) => {
          const weekday = formatDate(date)[0] // "Wed 30 Dec" gives "W"
          const isToday = date === dayFromToday(0)
          const fullText = `${formatDate(date)}: ${formatValue(value)}`

          return (
            <li key={date} title={fullText} className="min-w-0 flex-1 text-center text-xs">
              {/* Screen readers get this sentence instead of the bar */}
              <span className="sr-only">{fullText}</span>
              <div aria-hidden="true">
                <div className="flex h-32 flex-col items-center justify-end border-b border-slate-200 dark:border-slate-700">
                  {value > 0 && (
                    <>
                      <span className="mb-1 font-medium">{formatLabel(value)}</span>
                      <div
                        className={`w-full max-w-6 rounded-t ${color}`}
                        style={{ height: `${(value / scale) * 80}%` }}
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
