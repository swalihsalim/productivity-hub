import { createClient } from '@supabase/supabase-js'

// The one connection to Supabase, shared by the whole app.
// The values come from .env.local, which is not uploaded to GitHub.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
)
