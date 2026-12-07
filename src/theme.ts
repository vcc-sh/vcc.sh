// The palettes themselves live in style.css, keyed by these ids. The same ids
// are repeated in the pre-paint scripts in index.html and public/404.html.
export const SCHEMES = [
  { id: 'amber', name: 'Amber Rail' },
  { id: 'phosphor', name: 'Phosphor' },
  { id: 'blueprint', name: 'Blueprint' },
  { id: 'copper', name: 'Copper Trace' },
  { id: 'ultraviolet', name: 'Ultraviolet' },
] as const

export const MODES = [
  { id: 'system', label: 'System' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
] as const

export type Scheme = (typeof SCHEMES)[number]['id']
export type Mode = (typeof MODES)[number]['id']

export const isScheme = (value: unknown): value is Scheme =>
  SCHEMES.some((scheme) => scheme.id === value)

export const isMode = (value: unknown): value is Mode =>
  MODES.some((mode) => mode.id === value)
