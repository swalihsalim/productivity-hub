import ThemeToggle from './ThemeToggle'
import { muted, secondaryButton } from './styles'
import { supabase } from './supabase'

export default function PageHeader({ title, subtitle }) {
  return (
    <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h2 className="text-2xl font-semibold wrap-anywhere">{title}</h2>
        <p className={muted}>{subtitle}</p>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        {/* 'local' logs out this browser only, not the user's other devices */}
        <button onClick={() => supabase.auth.signOut({ scope: 'local' })} className={secondaryButton}>
          Log out
        </button>
      </div>
    </header>
  )
}
