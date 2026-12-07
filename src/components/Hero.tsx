import { GITHUB_URL } from '../links.ts'
import { installAnchor, PROJECTS, UPCOMING } from '../projects.ts'

export function Hero() {
  const first = PROJECTS[0]

  return (
    <section id="top" className="hero container">
      <div className="hero-copy">
        <div className="eyebrow eyebrow-accent">Open-source supply rail</div>
        <h1>Put power to your projects.</h1>
        <p className="lede">
          vcc.sh is the rail that open-source infrastructure tools hang off. The first one on it is
          unifi-operator, which lets you manage a UniFi network from Kubernetes.
        </p>
        <div className="actions">
          <a href={`#${installAnchor(first)}`} className="button button-primary">
            Install {first.name}
          </a>
          <a href={GITHUB_URL} className="button button-secondary">
            Source on GitHub
          </a>
        </div>
      </div>

      <nav id="rail" className="rail" aria-label="Projects on the rail">
        <div className="rail-line">
          <span>VCC</span>
          <span className="rail-trace" aria-hidden="true" />
          <span className="led" aria-hidden="true" />
        </div>
        <ul className="rail-taps">
          {PROJECTS.map((project, index) => (
            <li key={project.id} className="tap tap-live">
              <span className="tap-drop" aria-hidden="true" />
              <a href={`#${project.id}`} className="tap-card">
                <div className="tap-tag">
                  <span className="tap-dot" aria-hidden="true" />
                  TAP {String(index + 1).padStart(2, '0')} / LIVE
                </div>
                <div className="tap-title">{project.name}</div>
                <div className="tap-body">{project.summary}</div>
              </a>
            </li>
          ))}
          {UPCOMING.map((tap) => (
            <li key={tap.tag} className="tap">
              <span className="tap-drop" aria-hidden="true" />
              <div className="tap-card">
                <div className="tap-tag">
                  <span className="tap-dot" aria-hidden="true" />
                  {tap.tag}
                </div>
                <div className="tap-title">{tap.title}</div>
                <div className="tap-body">{tap.body}</div>
              </div>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}
