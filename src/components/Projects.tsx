import { GITHUB_URL } from '../links.ts'
import { InstallPanel } from './InstallPanel.tsx'

// Bracketed entries are placeholders carried over from the design; replace
// them as unifi-operator's details are settled.
const FEATURES = [
  '[FEATURE ONE, e.g. the first resource the operator manages]',
  '[FEATURE TWO]',
  '[FEATURE THREE]',
]

export function Projects({ powered }: { powered: boolean }) {
  return (
    <section id="projects" className="band">
      <div className="container band-inner">
        <div className="section-head">
          <div className="eyebrow">01 / FIRST RELEASE</div>
          <h2>unifi-operator</h2>
        </div>
        <div className="project">
          <div className="project-copy">
            <p className="project-lede">
              A Kubernetes operator for UniFi. Describe your network as custom resources, commit
              them to Git, and let the operator keep the controller in line.
            </p>
            <div className="chips">
              <span className="chip">unifi.vcc.sh/v1alpha1</span>
              <span className="chip">[LICENSE]</span>
              <span className="chip chip-status">{powered ? 'powered' : 'no power'}</span>
            </div>
            <ul className="features">
              {FEATURES.map((feature) => (
                <li key={feature}>
                  <span className="features-mark" aria-hidden="true">
                    +
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <div className="project-links">
              <a href={GITHUB_URL}>Source on GitHub</a>
              <a href="#install">Read the docs</a>
            </div>
            <p className="fineprint">
              Not affiliated with or endorsed by Ubiquiti. UniFi is a trademark of Ubiquiti Inc.
            </p>
          </div>
          <InstallPanel />
        </div>
      </div>
    </section>
  )
}
