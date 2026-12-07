import { useEffect } from 'react'

const DARK_QUERY = '(prefers-color-scheme: dark)'

// Keeps data-theme on <html> in step with the visitor's light/dark preference
// if it changes while the page is open. The script in index.html sets the
// initial value before first paint; the colour scheme itself is fixed there
// too, as data-scheme.
export function useSystemTheme() {
  useEffect(() => {
    const query = window.matchMedia(DARK_QUERY)
    const apply = () => {
      document.documentElement.dataset.theme = query.matches ? 'dark' : 'light'
    }
    apply()
    query.addEventListener('change', apply)
    return () => query.removeEventListener('change', apply)
  }, [])
}
