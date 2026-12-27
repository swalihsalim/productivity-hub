import { createClient } from '@supabase/supabase-js'

// Email links come back with details after the # in the address.
// These are read first, because Supabase clears them once it has logged the user in.
const linkDetails = new URLSearchParams(window.location.hash.slice(1))
export const emailLinkFailed = linkDetails.has('error')
export const openedResetLink = linkDetails.get('type') === 'recovery'

// The one connection to Supabase, shared by the whole app.
// The values come from .env.local, which is not uploaded to GitHub.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
)
