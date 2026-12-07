import { GITHUB_URL } from '../links.ts'

export function Header() {
  return (
    <header className="header container">
      <a href="#top" className="brand">
        <span className="led" aria-hidden="true" />
        vcc.sh
      </a>
      <nav className="nav">
        <a href="#projects">Projects</a>
        <a href="#install">Install</a>
        <a href={GITHUB_URL}>GitHub</a>
      </nav>
    </header>
  )
}
