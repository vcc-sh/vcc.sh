import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { highlight } from '../highlight.tsx'
import { installAnchor, type Project, type Release, type Snippet } from '../projects.ts'

type CopyState = 'idle' | 'copied' | 'selected'

// One block of code with its note and its own Copy button. When the clipboard
// is refused (insecure contexts, some mobile browsers) the text is selected
// instead, so the visitor's own copy shortcut still works.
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
          {highlight(snippet.code, snippet.lang)}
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

// A numbered step whose body shows only while it is the open one, so the
// panel reads as three headings and one body rather than three code dumps.
function Step({
  anchor,
  number,
  title,
  open,
  onOpen,
  children,
}: {
  anchor: string
  number: number
  title: string
  open: boolean
  onOpen: () => void
  children: ReactNode
}) {
  const id = `${anchor}-step-${number}`

  return (
    <section className="step" aria-labelledby={`${id}-title`}>
      <button
        type="button"
        className="step-head"
        id={`${id}-title`}
        aria-expanded={open}
        aria-controls={`${id}-body`}
        onClick={onOpen}
      >
        <span className="step-num" aria-hidden="true">
          {number}
        </span>
        <span className="step-title">{title}</span>
        <svg
          className="step-chevron"
          viewBox="0 0 16 16"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </button>
      {open && (
        <div id={`${id}-body`} className="step-body">
          {children}
        </div>
      )}
    </section>
  )
}

export function InstallPanel({ project, release }: { project: Project; release: Release }) {
  const { install, connect, declare } = release
  const anchor = installAnchor(project)
  const [open, setOpen] = useState(1)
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
          {release.version} · Helm 3 · {project.requires}
        </span>
      </div>

      <Step anchor={anchor} number={1} title="Install the operator" open={open === 1} onOpen={() => setOpen(1)}>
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
      </Step>

      <Step anchor={anchor} number={2} title={connect.label} open={open === 2} onOpen={() => setOpen(2)}>
        <CodeBlock snippet={connect} name="Secret and ProviderConfig" />
      </Step>

      <Step anchor={anchor} number={3} title={declare.label} open={open === 3} onOpen={() => setOpen(3)}>
        <CodeBlock snippet={declare} name={`${declare.label} resource`} />
      </Step>

      <div className="install-foot">
        <a href={release.installGuideUrl}>Full install guide, including Sealed Secrets and SOPS</a>
      </div>
    </div>
  )
}
