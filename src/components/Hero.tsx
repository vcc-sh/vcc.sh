import { GITHUB_URL } from '../links.ts'
import { installAnchor, PROJECTS } from '../projects.ts'

export function Hero() {
  const first = PROJECTS[0]

  return (
    <section id="top" className="hero container">
      <div className="hero-copy">
        <h1>Put power to your projects.</h1>
        <p className="lede">
          vcc.sh publishes open-source tools for running infrastructure from Kubernetes. The
          first, <b>{first.name}</b>, manages a UniFi network as custom resources: declare it,
          commit it, and the controller is kept in line.
        </p>
        <div className="actions">
          <a href={`#${installAnchor(first)}`} className="button button-primary">
            Install {first.name}
          </a>
          <a href={GITHUB_URL} className="button button-secondary">
            vcc-sh on GitHub
          </a>
          <span className="meta">
            {first.version} · released {first.released}
          </span>
        </div>
      </div>

      <nav id="rail" className="rail" aria-label="Projects">
        <div className="rail-line">
          <span className="rail-label">VCC</span>
          <span className="rail-gloss">
            supply rail · {PROJECTS.length === 1 ? 'one project' : `${PROJECTS.length} projects`},
            more taps as they ship
          </span>
          <span className="rail-trace" aria-hidden="true" />
          <span className="led" aria-hidden="true" />
        </div>
        <ul className="rail-taps">
          {PROJECTS.map((project) => (
            <li key={project.id} className="tap">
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
