import { GITHUB_URL } from '../links.ts'

export function Footer() {
  return (
    <footer className="band">
      <div className="footer container">
        <span>&copy; vcc.sh {new Date().getFullYear()}</span>
        <a href={GITHUB_URL}>GitHub</a>
      </div>
    </footer>
  )
}
