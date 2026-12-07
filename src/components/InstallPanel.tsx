import { useState } from 'react'

// [ORG], [KIND] and [YOUR SPEC] are placeholders carried over from the design.
const SNIPPETS = [
  {
    id: 'helm',
    label: 'helm',
    note: 'Replace [ORG] with the GitHub org.',
    code: `helm install unifi-operator \\
  oci://ghcr.io/[ORG]/charts/unifi-operator \\
  --namespace unifi-system \\
  --create-namespace`,
  },
  {
    id: 'kubectl',
    label: 'kubectl',
    note: 'Replace [ORG] with the GitHub org.',
    code: `kubectl apply -f \\
  https://github.com/[ORG]/unifi-operator/\\
  releases/latest/download/install.yaml`,
  },
  {
    id: 'resource',
    label: 'resource.yaml',
    note: 'Placeholder shape. Swap in a real resource.',
    code: `apiVersion: unifi.vcc.sh/v1alpha1
kind: [KIND]
metadata:
  name: example
spec:
  # [YOUR SPEC]`,
  },
] as const

type SnippetId = (typeof SNIPPETS)[number]['id']

export function InstallPanel() {
  const [active, setActive] = useState<SnippetId>('helm')
  // Remembering which snippet was copied, rather than a bare flag, means the
  // button reads "Copy" again as soon as another tab is opened.
  const [copied, setCopied] = useState<SnippetId | null>(null)
  const current = SNIPPETS.find((snippet) => snippet.id === active) ?? SNIPPETS[0]

  const copy = () => {
    navigator.clipboard.writeText(current.code).then(
      () => setCopied(current.id),
      () => {},
    )
  }

  return (
    <div id="install" className="install panel">
      <div className="tabs" role="tablist" aria-label="Install method">
        {SNIPPETS.map((snippet) => (
          <button
            key={snippet.id}
            type="button"
            role="tab"
            id={`tab-${snippet.id}`}
            aria-selected={snippet.id === active}
            aria-controls="install-panel"
            className="tab"
            onClick={() => setActive(snippet.id)}
          >
            {snippet.label}
          </button>
        ))}
      </div>
      <div
        id="install-panel"
        role="tabpanel"
        aria-labelledby={`tab-${current.id}`}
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
