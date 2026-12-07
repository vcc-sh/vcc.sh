import { useEffect, useState, useSyncExternalStore } from 'react'
import { isMode, isScheme, type Mode, type Scheme } from '../theme.ts'

const STORAGE_KEY = 'vcc-theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

interface Choice {
  scheme: Scheme
  mode: Mode
}

function load(): Choice {
  const choice: Choice = { scheme: 'amber', mode: 'system' }
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    if (typeof saved === 'object' && saved !== null) {
      const { scheme, mode } = saved as Record<string, unknown>
      if (isScheme(scheme)) choice.scheme = scheme
      if (isMode(mode)) choice.mode = mode
    }
  } catch {
    // Storage blocked or holding something unparseable: use the defaults.
  }
  return choice
}

function subscribeToSystem(onChange: () => void) {
  const query = window.matchMedia(DARK_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

const systemIsDark = () => window.matchMedia(DARK_QUERY).matches

export function useTheme() {
  const [choice, setChoice] = useState(load)
  const systemDark = useSyncExternalStore(subscribeToSystem, systemIsDark)
  const tone = choice.mode === 'system' ? (systemDark ? 'dark' : 'light') : choice.mode

  useEffect(() => {
    document.documentElement.dataset.scheme = choice.scheme
    document.documentElement.dataset.theme = tone
  }, [choice.scheme, tone])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(choice))
    } catch {
      // The choice still applies for this visit; it just will not be remembered.
    }
  }, [choice])

  const update = (patch: Partial<Choice>) => setChoice((current) => ({ ...current, ...patch }))

  return {
    scheme: choice.scheme,
    mode: choice.mode,
    setScheme: (scheme: Scheme) => update({ scheme }),
    setMode: (mode: Mode) => update({ mode }),
  }
}
