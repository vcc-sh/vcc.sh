// Everything the page knows about each project. Adding an entry to PROJECTS
// produces both its lit card on the rail in the hero and the section that card
// scrolls to; `id` is the anchor that ties the two together.
//
// Bracketed text is a placeholder carried over from the design.

export interface Snippet {
  id: string
  label: string
  note: string
  code: string
}

export interface Project {
  /** Anchor of the project's section, so keep it URL-safe. */
  id: string
  name: string
  /** Small caps line above the section heading. */
  label: string
  /** One line shown on the project's card on the rail. */
  summary: string
  description: string
  chips: string[]
  features: string[]
  sourceUrl: string
  docsUrl: string
  /** Trademark or affiliation note, if the project needs one. */
  disclaimer?: string
  snippets: Snippet[]
}

export const PROJECTS: Project[] = [
  {
    id: 'unifi-operator',
    name: 'unifi-operator',
    label: '01 / FIRST RELEASE',
    summary: 'A Kubernetes operator for UniFi.',
    description:
      'A Kubernetes operator for UniFi. Describe your network as custom resources, commit them to Git, and let the operator keep the controller in line.',
    chips: ['unifi.vcc.sh/v1alpha1', '[LICENSE]'],
    features: [
      '[FEATURE ONE, e.g. the first resource the operator manages]',
      '[FEATURE TWO]',
      '[FEATURE THREE]',
    ],
    sourceUrl: 'https://github.com/orgs/vcc-sh/',
    // No published docs yet, so this stays on the page.
    docsUrl: '#install-unifi-operator',
    disclaimer:
      'Not affiliated with or endorsed by Ubiquiti. UniFi is a trademark of Ubiquiti Inc.',
    snippets: [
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
    ],
  },
]

// Unlit cards after the real projects: what is coming, and the open invitation.
// They have no section, so they are not links.
export const UPCOMING = [
  { tag: 'TAP 02', title: '[NEXT PROJECT]', body: '[One line on what it does]' },
  {
    tag: 'OPEN TAP',
    title: 'Yours?',
    body: 'Issues and pull requests are welcome on every project.',
  },
]

export const installAnchor = (project: Project) => `install-${project.id}`
