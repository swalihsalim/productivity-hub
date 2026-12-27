import ThemeToggle from './ThemeToggle'
import { card } from './styles'

// The centred page used for logging in, signing up and passwords
export default function AuthCard({ title, children }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-50 p-6 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Productivity Hub</h1>
      <main className={`${card} w-full max-w-sm p-6`}>
        <h2 className="mb-5 text-lg font-semibold">{title}</h2>
        {children}
      </main>
      <ThemeToggle />
    </div>
  )
}
