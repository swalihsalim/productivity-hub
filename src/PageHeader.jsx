import ThemeToggle from './ThemeToggle'
import { muted } from './styles'

export default function PageHeader({ title, subtitle }) {
  return (
    <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h2 className="text-2xl font-semibold">{title}</h2>
        <p className={muted}>{subtitle}</p>
      </div>
      <ThemeToggle />
    </header>
  )
}
