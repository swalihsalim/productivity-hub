import { useEffect, useState } from 'react'

// null when there is no running timer, or the saved text is damaged
function parseTimer(text) {
  try {
    const timer = JSON.parse(text)
    return Number.isFinite(timer?.startedAt) ? timer : null
  } catch {
    return null
  }
}

// Remembers when the timer started, not how long it has run.
// The time passed is worked out from that, so it stays right after a refresh or with the tab closed.
// Without a storageKey (the demo) the timer lasts until the page is refreshed.
export function useStudyTimer(storageKey) {
  const [timer, setTimer] = useState(() => (storageKey ? parseTimer(localStorage.getItem(storageKey)) : null))

  // Another tab started or stopped the timer, so follow it
  useEffect(() => {
    if (!storageKey) return
    const follow = (event) => {
      if (event.key === storageKey) setTimer(parseTimer(event.newValue))
    }
    window.addEventListener('storage', follow)
    return () => window.removeEventListener('storage', follow)
  }, [storageKey])

  function start(subject) {
    const started = { startedAt: Date.now(), subject }
    if (storageKey) localStorage.setItem(storageKey, JSON.stringify(started))
    setTimer(started)
  }

  function clear() {
    if (storageKey) localStorage.removeItem(storageKey)
    setTimer(null)
  }

  return { timer, start, clear }
}
