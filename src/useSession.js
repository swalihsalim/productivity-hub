import { useEffect, useState } from 'react'
import { supabase } from './supabase'

// Returns undefined while checking, null when logged out, or the session when logged in
export function useSession() {
  const [session, setSession] = useState(undefined)

  // Supabase calls this once at the start, then after every log in and log out
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => setSession(newSession))
    return () => data.subscription.unsubscribe()
  }, [])

  return session
}
