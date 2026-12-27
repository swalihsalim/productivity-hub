import { useState } from 'react'
import AuthCard from '../AuthCard'
import PasswordField from '../PasswordField'
import { explainAuthError } from '../authErrors'
import { primaryButton } from '../styles'
import { supabase } from '../supabase'

// Shown after opening a reset link. The link has already logged the user in.
export default function NewPassword({ onDone }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const { error } = await supabase.auth.updateUser({ password })
    setBusy(false)
    if (error) setError(explainAuthError(error))
    else onDone()
  }

  return (
    <AuthCard title="Choose a new password">
      <form onSubmit={handleSubmit} className="space-y-4">
        <PasswordField
          label="New password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          isNew
        />
        {error && (
          <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy} className={`${primaryButton} w-full disabled:opacity-60`}>
          {busy ? 'Please wait' : 'Save new password'}
        </button>
      </form>
    </AuthCard>
  )
}
