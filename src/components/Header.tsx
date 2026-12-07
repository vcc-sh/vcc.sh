import { GITHUB_URL } from '../links.ts'
import { installAnchor, PROJECTS } from '../projects.ts'

export function Header() {
  return (
    <div className="header-band">
      <header className="header container">
        <a href="#top" className="brand">
          <span className="led" aria-hidden="true" />
          vcc.sh
        </a>
        <nav className="nav">
          <a href="#rail">Projects</a>
          <a href={`#${installAnchor(PROJECTS[0])}`}>Install</a>
          <a href={GITHUB_URL}>GitHub</a>
        </nav>
      </header>
    </div>
  )
}
