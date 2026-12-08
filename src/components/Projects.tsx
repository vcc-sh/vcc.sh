import { PROJECTS } from '../projects.ts'
import { InstallPanel } from './InstallPanel.tsx'

export function Projects() {
  return PROJECTS.map((project) => (
    <section key={project.id} id={project.id} className="band">
      <div className="container band-inner">
        <div className="section-head">
          <h2>{project.name}</h2>
          <span className="meta">
            {project.apiGroup} · {project.label}
          </span>
        </div>
        <div className="project">
          <div className="project-copy">
            <p className="project-lede">{project.description}</p>
            <ul className="features">
              {project.features.map((feature) => (
                <li key={feature.lead}>
                  <span className="features-mark" aria-hidden="true">
                    +
                  </span>
                  <span>
                    <b>{feature.lead}</b> {feature.text}
                  </span>
                </li>
              ))}
            </ul>
            <div className="project-links">
              <a href={project.sourceUrl}>Source on GitHub</a>
              <a href={project.docsUrl}>Read the docs</a>
              <a href={project.releasesUrl}>Releases</a>
            </div>
            {project.disclaimer && <p className="fineprint">{project.disclaimer}</p>}
          </div>
          <InstallPanel project={project} />
        </div>
      </div>
    </section>
  ))
}
