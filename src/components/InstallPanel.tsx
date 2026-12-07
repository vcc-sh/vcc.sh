import { useState } from 'react'
import { installAnchor, type Project } from '../projects.ts'

export function InstallPanel({ project }: { project: Project }) {
  const { snippets } = project
  const anchor = installAnchor(project)
  const [active, setActive] = useState(snippets[0].id)
  // Remembering which snippet was copied, rather than a bare flag, means the
  // button reads "Copy" again as soon as another tab is opened.
  const [copied, setCopied] = useState<string | null>(null)
  const current = snippets.find((snippet) => snippet.id === active) ?? snippets[0]

  const copy = () => {
    navigator.clipboard.writeText(current.code).then(
      () => setCopied(current.id),
      () => {},
    )
  }

  return (
    <div id={anchor} className="install panel">
      <div className="tabs" role="tablist" aria-label={`Install ${project.name}`}>
        {snippets.map((snippet) => (
          <button
            key={snippet.id}
            type="button"
            role="tab"
            id={`${anchor}-tab-${snippet.id}`}
            aria-selected={snippet.id === active}
            aria-controls={`${anchor}-panel`}
            className="tab"
            onClick={() => setActive(snippet.id)}
          >
            {snippet.label}
          </button>
        ))}
      </div>
      <div
        id={`${anchor}-panel`}
        role="tabpanel"
        aria-labelledby={`${anchor}-tab-${current.id}`}
        className="install-code"
      >
        <pre>{current.code}</pre>
      </div>
      <div className="install-foot">
        <span className="fineprint">{current.note}</span>
        <button type="button" className="copy" onClick={copy}>
          {copied === current.id ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  )
}
