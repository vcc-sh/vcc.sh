import { GITHUB_URL } from '../links.ts'
import { PROJECTS } from '../projects.ts'

export function Footer() {
  const first = PROJECTS[0]
  const release = first.release

  return (
    <footer className="band">
      <div className="footer container">
        <span>&copy; {new Date().getFullYear()} The vcc.sh Authors</span>
        <nav aria-label="Footer">
          <a href={GITHUB_URL}>GitHub</a>
          {release && <a href={release.docsUrl}>Docs</a>}
          {release && <a href={release.releasesUrl}>Releases</a>}
          <a href={`${first.sourceUrl}/issues`}>Report an issue</a>
        </nav>
      </div>
    </footer>
  )
}
