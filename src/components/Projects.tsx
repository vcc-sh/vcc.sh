import { PROJECTS } from '../projects.ts'
import { InstallPanel } from './InstallPanel.tsx'

export function Projects() {
  return PROJECTS.map((project) => (
    <section key={project.id} id={project.id} className="band">
      <div className="container band-inner">
        <div className="section-head">
          <div className="eyebrow">{project.label}</div>
          <h2>{project.name}</h2>
        </div>
        <div className="project">
          <div className="project-copy">
            <p className="project-lede">{project.description}</p>
            <div className="chips">
              {project.chips.map((chip) => (
                <span key={chip} className="chip">
                  {chip}
                </span>
              ))}
            </div>
            <ul className="features">
              {project.features.map((feature) => (
                <li key={feature}>
                  <span className="features-mark" aria-hidden="true">
                    +
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <div className="project-links">
              <a href={project.sourceUrl}>Source on GitHub</a>
              <a href={project.docsUrl}>Read the docs</a>
            </div>
            {project.disclaimer && <p className="fineprint">{project.disclaimer}</p>}
          </div>
          <InstallPanel project={project} />
        </div>
      </div>
    </section>
  ))
}
