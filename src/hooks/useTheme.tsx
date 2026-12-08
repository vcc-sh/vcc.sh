import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

// The visitor's choice: follow the system, or pin light or dark. It is kept
// in localStorage under `theme`; the script in index.html (and public/404.html)
// reads the same key before first paint so the page never flashes the wrong
// tone. The colour scheme itself (amber, phosphor, ...) is fixed in index.html
// as data-scheme and is not part of this.
export type Preference = 'system' | 'light' | 'dark'
type Resolved = 'light' | 'dark'

const PREFERENCES: Preference[] = ['system', 'light', 'dark']

interface ThemeContextValue {
  preference: Preference
  resolved: Resolved
  /** Steps system -> light -> dark -> system. */
  cycle: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

const STORAGE_KEY = 'theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

function storedPreference(): Preference {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark' || stored === 'system') return stored
  } catch {
    // Storage can be unavailable (private browsing, blocked cookies).
  }
  return 'system'
}

function systemTheme(): Resolved {
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState<Preference>(storedPreference)
  const [system, setSystem] = useState<Resolved>(systemTheme)

  const resolved: Resolved = preference === 'system' ? system : preference

  useEffect(() => {
    document.documentElement.dataset.theme = resolved
    try {
      localStorage.setItem(STORAGE_KEY, preference)
    } catch {
      // Nothing to do; the choice lasts for this page view only.
    }
  }, [preference, resolved])

  // Follow the system preference if it changes while the page is open.
  useEffect(() => {
    const query = window.matchMedia(DARK_QUERY)
    const apply = () => setSystem(query.matches ? 'dark' : 'light')
    query.addEventListener('change', apply)
    return () => query.removeEventListener('change', apply)
  }, [])

  const cycle = useCallback(() => {
    // A short, page-wide transition so the swap reads as a change of tone
    // rather than a flash; see html.theme-transitioning in style.css.
    const root = document.documentElement
    root.classList.add('theme-transitioning')
    window.setTimeout(() => root.classList.remove('theme-transitioning'), 200)
    setPreference((current) => PREFERENCES[(PREFERENCES.indexOf(current) + 1) % PREFERENCES.length])
  }, [])

  const value = useMemo(() => ({ preference, resolved, cycle }), [preference, resolved, cycle])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within ThemeProvider')
  return context
}
