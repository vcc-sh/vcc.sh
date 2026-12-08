import { type Plan, type Project } from '../projects.ts'

// Stands where the install panel will go once the project ships: what the
// first release covers and the design decisions worth knowing before then.
export function PlanPanel({ project, plan }: { project: Project; plan: Plan }) {
  return (
    <div className="plan panel">
      <div className="install-head">
        <h3>Planned</h3>
        <span className="meta">
          {project.requires} · {project.license}
        </span>
      </div>
      <div className="plan-body">
        <p className="step-title">The first release covers</p>
        <ul className="kinds" aria-label="Kinds in the first release">
          {plan.kinds.map((kind) => (
            <li key={kind} className="chip">
              {kind}
            </li>
          ))}
        </ul>
        <p className="step-note">
          Every other collection and settings service ships generated and unit-tested, tracked in
          a coverage table that is the project&rsquo;s work list.
        </p>
        <ul className="plan-notes">
          {plan.notes.map((note) => (
            <li key={note}>
              <span className="features-mark" aria-hidden="true">
                +
              </span>
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
