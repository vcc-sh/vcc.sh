import { useTheme } from '../hooks/useTheme.ts'
import { MODES, SCHEMES } from '../theme.ts'

export function ThemeBar() {
  const { scheme, mode, setScheme, setMode } = useTheme()
  const schemeName = SCHEMES.find((s) => s.id === scheme)?.name

  return (
    <div className="themebar">
      <div className="themebar-inner container">
        <div className="themebar-group themebar-schemes" role="radiogroup" aria-label="Colour scheme">
          <span className="themebar-label">SCHEME</span>
          {SCHEMES.map((s) => (
            <button
              key={s.id}
              type="button"
              role="radio"
              aria-checked={s.id === scheme}
              aria-label={s.name}
              title={s.name}
              className="swatch"
              data-swatch={s.id}
              onClick={() => setScheme(s.id)}
            >
              <span aria-hidden="true" />
            </button>
          ))}
          <span className="themebar-current">{schemeName}</span>
        </div>
        <div className="themebar-group" role="radiogroup" aria-label="Colour mode">
          <span className="themebar-label">MODE</span>
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={m.id === mode}
              className="mode"
              onClick={() => setMode(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
