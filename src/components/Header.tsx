import { GITHUB_URL } from '../links.ts'
import { installAnchor, PROJECTS } from '../projects.ts'
import { ThemeToggle } from './ThemeToggle.tsx'

export function Header() {
  return (
    <div className="header-band">
      <header className="header container">
        <a href="#top" className="brand">
          <svg className="brand-mark" viewBox="8 21 48 24" width="36" height="18" aria-hidden="true">
            <path
              fill="currentColor"
              d="M8.4 22.4h7.7l11 9.2-11 8.9H8.6l11-8.9zM19.5 22.4h7.7l11 9.2-10.8 8.9h-7.5l10.8-8.9z"
            />
            <path fill="var(--accent)" d="M40 29.3h15.6v4.1H40zM8.4 42.2h47.2v1.6H8.4z" />
          </svg>
          vcc.sh
        </a>
        <nav className="nav">
          <a href="#rail">Projects</a>
          <a href={`#${installAnchor(PROJECTS.find((project) => project.release) ?? PROJECTS[0])}`}>
            Install
          </a>
          <a href={GITHUB_URL}>GitHub</a>
          <ThemeToggle />
        </nav>
      </header>
    </div>
  )
}
