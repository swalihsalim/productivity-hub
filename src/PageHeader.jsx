import { useContext } from 'react'
import ThemeToggle from './ThemeToggle'
import { DataContext } from './dataContext'
import { muted, secondaryButton } from './styles'

export default function PageHeader({ title, subtitle }) {
  const { isDemo, leave } = useContext(DataContext)

  return (
    <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h2 className="text-2xl font-semibold wrap-anywhere">{title}</h2>
        <p className={muted}>{subtitle}</p>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <button onClick={leave} className={secondaryButton}>
          {isDemo ? 'Leave demo' : 'Log out'}
        </button>
      </div>
    </header>
  )
}
