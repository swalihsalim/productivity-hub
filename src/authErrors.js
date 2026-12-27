const messages = {
  invalid_credentials: 'The email or password is incorrect.',
  email_not_confirmed: 'Confirm your email first, using the link we sent you.',
  over_email_send_rate_limit: 'Too many emails sent. Wait a while and try again.',
  same_password: 'Choose a password that is different from your old one.',
}

// Turns a Supabase login error into a message for the user
export function explainAuthError(error) {
  if (error.name === 'AuthRetryableFetchError') return 'Could not reach the server. Check your connection and try again.'
  return messages[error.code] ?? error.message
}
