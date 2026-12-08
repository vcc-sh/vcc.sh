import { useRef, useState, type KeyboardEvent } from 'react'
import { installAnchor, type Project, type Snippet } from '../projects.ts'

type CopyState = 'idle' | 'copied' | 'selected'

// One block of code with its own Copy button. When the clipboard is refused
// (insecure contexts, some mobile browsers) the text is selected instead, so
// the visitor's own copy shortcut still works.
function CodeBlock({ snippet, name }: { snippet: Snippet; name: string }) {
  const pre = useRef<HTMLPreElement>(null)
  const [state, setState] = useState<CopyState>('idle')

  const copy = () => {
    navigator.clipboard.writeText(snippet.code).then(
      () => setState('copied'),
      () => {
        if (pre.current) window.getSelection()?.selectAllChildren(pre.current)
        setState('selected')
      },
    )
  }

  const label = state === 'copied' ? 'Copied' : state === 'selected' ? 'Selected' : 'Copy'

  return (
    <>
      <div className="code">
        <pre ref={pre} tabIndex={0} aria-label={name}>
          {snippet.code}
        </pre>
      </div>
      <div className="code-foot">
        <p className="step-note">{snippet.note}</p>
        <button
          type="button"
          className="copy"
          onClick={copy}
          onBlur={() => setState('idle')}
          title={state === 'selected' ? 'The clipboard was refused; press your copy shortcut' : undefined}
        >
          {label}
          <span className="visually-hidden"> {name}</span>
        </button>
      </div>
    </>
  )
}

export function InstallPanel({ project }: { project: Project }) {
  const { install, connect, declare } = project
  const anchor = installAnchor(project)
  const [active, setActive] = useState(install[0].id)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const current = install.find((snippet) => snippet.id === active) ?? install[0]

  // Arrow keys move between tabs and select as they go, Home and End jump to
  // the ends: the keyboard contract that role="tab" promises.
  const onTabKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = install.findIndex((snippet) => snippet.id === active)
    const last = install.length - 1
    let next: number | null = null
    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
    else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = last
    if (next === null) return
    event.preventDefault()
    setActive(install[next].id)
    tabs.current[next]?.focus()
  }

  return (
    <div id={anchor} className="install panel">
      <div className="install-head">
        <h3>Install {project.name}</h3>
        <span className="meta">
          {project.version} · Helm 3 · {project.requires}
        </span>
      </div>

      <section className="step" aria-labelledby={`${anchor}-step-1`}>
        <div className="step-head">
          <span className="step-num" aria-hidden="true">
            1
          </span>
          <span id={`${anchor}-step-1`} className="step-title">
            Install the operator
          </span>
        </div>
        <div
          className="tabs"
          role="tablist"
          aria-label="Install method"
          aria-orientation="horizontal"
          onKeyDown={onTabKey}
        >
          {install.map((snippet, index) => (
            <button
              key={snippet.id}
              ref={(element) => {
                tabs.current[index] = element
              }}
              type="button"
              role="tab"
              id={`${anchor}-tab-${snippet.id}`}
              aria-selected={snippet.id === active}
              aria-controls={`${anchor}-panel`}
              tabIndex={snippet.id === active ? 0 : -1}
              className="tab"
              onClick={() => setActive(snippet.id)}
            >
              {snippet.label}
            </button>
          ))}
        </div>
        <div id={`${anchor}-panel`} role="tabpanel" aria-labelledby={`${anchor}-tab-${current.id}`}>
          <CodeBlock snippet={current} name={`${current.label} install command`} />
        </div>
      </section>

      <section className="step" aria-labelledby={`${anchor}-step-2`}>
        <div className="step-head">
          <span className="step-num" aria-hidden="true">
            2
          </span>
          <span id={`${anchor}-step-2`} className="step-title">
            {connect.label}
          </span>
        </div>
        <CodeBlock snippet={connect} name="Secret and ProviderConfig" />
      </section>

      <section className="step" aria-labelledby={`${anchor}-step-3`}>
        <div className="step-head">
          <span className="step-num" aria-hidden="true">
            3
          </span>
          <span id={`${anchor}-step-3`} className="step-title">
            {declare.label}
          </span>
        </div>
        <CodeBlock snippet={declare} name="Network resource" />
      </section>

      <div className="install-foot">
        <a href={project.installGuideUrl}>Full install guide, including Sealed Secrets and SOPS</a>
      </div>
    </div>
  )
}
