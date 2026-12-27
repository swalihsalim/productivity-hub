import { useState } from 'react'
import AuthCard from '../AuthCard'
import PasswordField from '../PasswordField'
import { explainAuthError } from '../authErrors'
import { field, muted, primaryButton } from '../styles'
import { emailLinkFailed, supabase } from '../supabase'

const modes = {
  login: { title: 'Log in', button: 'Log in' },
  signup: { title: 'Create an account', button: 'Sign up' },
  reset: { title: 'Reset your password', button: 'Send reset link' },
}

const linkButton = 'font-medium text-indigo-600 hover:underline dark:text-indigo-400'

// Sends the request for the current mode. Email links bring the user back to this site.
function sendRequest(mode, { name, email, password }) {
  const returnTo = window.location.origin
  if (mode === 'signup') {
    const options = { data: { name: name.trim() }, emailRedirectTo: returnTo }
    return supabase.auth.signUp({ email, password, options })
  }
  if (mode === 'reset') return supabase.auth.resetPasswordForEmail(email, { redirectTo: returnTo })
  return supabase.auth.signInWithPassword({ email, password })
}

export default function Login({ onTryDemo }) {
  const [mode, setMode] = useState('login')
  const [values, setValues] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState(emailLinkFailed ? 'That email link is invalid or has expired.' : '')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value })
  }

  function switchTo(newMode) {
    setMode(newMode)
    setError('')
    setNotice('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    setNotice('')
    const { data, error } = await sendRequest(mode, values)
    setBusy(false)

    if (error) {
      setError(explainAuthError(error))
      return
    }

    // These messages do not reveal whether an email is registered
    if (mode === 'signup' && !data.session) {
      switchTo('login')
      setValues({ ...values, password: '' })
      setNotice('Check your email for a confirmation link. If you already have an account, log in below.')
    } else if (mode === 'reset') {
      switchTo('login')
      setNotice('If that email has an account, a link to reset the password is on its way.')
    }
    // After a successful log in, useSession notices and App shows the dashboard
  }

  return (
    <AuthCard title={modes[mode].title}>
      {notice && (
        <p role="status" className="mb-4 text-sm text-emerald-700 dark:text-emerald-300">
          {notice}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'signup' && (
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
        {mode !== 'reset' && (
          <PasswordField label="Password" value={values.password} onChange={handleChange} isNew={mode === 'signup'} />
        )}

        {error && (
          <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">
            {error}
          </p>
        )}

        <button type="submit" disabled={busy} className={`${primaryButton} w-full disabled:opacity-60`}>
          {busy ? 'Please wait' : modes[mode].button}
        </button>
      </form>

      {mode === 'login' ? (
        <div className={`mt-5 space-y-2 text-center text-sm ${muted}`}>
          <p>
            <button onClick={() => switchTo('reset')} className={linkButton}>
              Forgot your password?
            </button>
          </p>
          <p>
            New here?{' '}
            <button onClick={() => switchTo('signup')} className={linkButton}>
              Create an account
            </button>
          </p>
          <div className="mt-5 border-t border-slate-200 pt-5 dark:border-slate-800">
            <button
              onClick={onTryDemo}
              className="w-full rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Try the demo
            </button>
            <p className="mt-2">No account needed</p>
          </div>
        </div>
      ) : (
        <p className={`mt-5 text-center text-sm ${muted}`}>
          {mode === 'signup' && 'Already have an account? '}
          <button onClick={() => switchTo('login')} className={linkButton}>
            {mode === 'signup' ? 'Log in' : 'Back to log in'}
          </button>
        </p>
      )}
    </AuthCard>
  )
}
