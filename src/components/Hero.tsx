import { GITHUB_URL } from '../links.ts'
import { installAnchor, PROJECTS } from '../projects.ts'

export function Hero() {
  const first = PROJECTS[0]
  const second = PROJECTS[1]
  const release = first.release

  return (
    <section id="top" className="hero container">
      <div className="hero-copy">
        <h1>Put power to your projects.</h1>
        <p className="lede">
          vcc.sh publishes open-source tools for running infrastructure from Kubernetes.{' '}
          <b>{first.name}</b> manages a UniFi network; <b>{second.name}</b> manages a TrueNAS box.
          Describe either as custom resources, commit them to Git, and the operator keeps the real
          thing in line.
        </p>
        <div className="actions">
          <a href={`#${installAnchor(first)}`} className="button button-primary">
            Install {first.name}
          </a>
          <a href={GITHUB_URL} className="button button-secondary">
            vcc-sh on GitHub
          </a>
          {release && (
            <span className="meta">
              {release.version} · released {release.released}
            </span>
          )}
        </div>
      </div>

      <nav id="rail" className="rail" aria-label="Projects">
        <div className="rail-line">
          <span className="rail-label">VCC</span>
          <span className="rail-trace" aria-hidden="true" />
          <span className="led" aria-hidden="true" />
        </div>
        <ul className="rail-taps">
          {PROJECTS.map((project) => (
            <li key={project.id} className={project.release ? 'tap' : 'tap tap-planned'}>
              <span className="tap-drop" aria-hidden="true" />
              <a href={`#${project.id}`} className="tap-card">
                <div className="tap-title">
                  <span className="tap-dot" aria-hidden="true" />
                  {project.name}
                </div>
                <div className="tap-body">{project.summary}</div>
                <div className="tap-meta">
                  <span className="tap-status">{project.status}</span>
                  <span>{project.requires}</span>
                  <span>{project.license}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}
