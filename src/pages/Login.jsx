import { useState } from 'react'
import ThemeToggle from '../ThemeToggle'
import { card, field, muted, primaryButton } from '../styles'
import { supabase } from '../supabase'

// An expired or already used email link comes back with an error in the address
const linkFailed = new URLSearchParams(window.location.hash.slice(1)).has('error')

function explain(error) {
  if (error.code === 'invalid_credentials') return 'The email or password is incorrect.'
  if (error.code === 'email_not_confirmed') return 'Confirm your email first, using the link we sent you.'
  if (error.code === 'over_email_send_rate_limit') return 'Too many emails sent. Wait a while and try again.'
  if (error.name === 'AuthRetryableFetchError') return 'Could not reach the server. Check your connection and try again.'
  return error.message
}

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [values, setValues] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState(linkFailed ? 'That email link is invalid or has expired.' : '')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value })
  }

  function switchMode() {
    setIsSignUp(!isSignUp)
    setError('')
    setNotice('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    setNotice('')

    const { email, password } = values
    const { data, error } = isSignUp
      ? await supabase.auth.signUp({
          email,
          password,
          options: { data: { name: values.name.trim() }, emailRedirectTo: window.location.origin },
        })
      : await supabase.auth.signInWithPassword({ email, password })

    setBusy(false)
    if (error) {
      setError(explain(error))
    } else if (!data.session) {
      // Supabase does not reveal whether an email is already registered
      setValues({ ...values, password: '' })
      setIsSignUp(false)
      setNotice('Check your email for a confirmation link. If you already have an account, log in below.')
    }
    // After a successful log in, useSession notices and App shows the dashboard
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-50 p-6 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Productivity Hub</h1>

      <main className={`${card} w-full max-w-sm p-6`}>
        <h2 className="mb-5 text-lg font-semibold">{isSignUp ? 'Create an account' : 'Log in'}</h2>

        {notice && (
          <p role="status" className="mb-4 text-sm text-emerald-700 dark:text-emerald-300">
            {notice}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <label className="block text-sm font-medium">
              Name
              <input
                name="name"
                value={values.name}
                onChange={handleChange}
                autoComplete="given-name"
                maxLength={40}
                required
                className={field}
              />
            </label>
          )}
          <label className="block text-sm font-medium">
            Email
            <input
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              autoComplete="email"
              required
              className={field}
            />
          </label>
          <label className="block text-sm font-medium">
            Password
            <input
              type="password"
              name="password"
              value={values.password}
              onChange={handleChange}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              minLength={isSignUp ? 8 : undefined}
              required
              className={field}
            />
            {isSignUp && <span className={`mt-1 block font-normal ${muted}`}>At least 8 characters</span>}
          </label>

          {error && (
            <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">
              {error}
            </p>
          )}

          <button type="submit" disabled={busy} className={`${primaryButton} w-full disabled:opacity-60`}>
            {busy ? 'Please wait' : isSignUp ? 'Sign up' : 'Log in'}
          </button>
        </form>

        <p className={`mt-5 text-center text-sm ${muted}`}>
          {isSignUp ? 'Already have an account?' : 'New here?'}{' '}
          <button onClick={switchMode} className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">
            {isSignUp ? 'Log in' : 'Create an account'}
          </button>
        </p>
      </main>

      <ThemeToggle />
    </div>
  )
}
