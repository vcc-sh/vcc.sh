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
    chips: ['network.unifi.vcc.sh/v1alpha1', 'Apache-2.0'],
    features: [
      'Networks, Wi-Fi, firewall zones and policies, ACLs, DNS policies and traffic lists as custom resources, with Crossplane-style management and deletion policies.',
      'Adopt an existing site: unifictl exports every object as YAML and imports it as resources that take ownership without changing anything.',
      'Prometheus metrics, a Grafana dashboard and alert rules ship in the chart, each behind a flag.',
    ],
    sourceUrl: 'https://github.com/vcc-sh/unifi-operator',
    docsUrl: 'https://vcc-sh.github.io/unifi-operator/',
    disclaimer:
      'Not affiliated with or endorsed by Ubiquiti. UniFi is a trademark of Ubiquiti Inc.',
    snippets: [
      {
        id: 'helm',
        label: 'helm',
        note: 'Installs the CRDs, RBAC and the operator. Add --version to pin a release.',
        code: `helm install unifi-operator \\
  oci://ghcr.io/vcc-sh/charts/unifi-operator \\
  --namespace unifi-system \\
  --create-namespace`,
      },
      {
        id: 'kubectl',
        label: 'kubectl',
        note: 'The same install without Helm, from the latest release.',
        code: `kubectl apply -f \\
  https://github.com/vcc-sh/unifi-operator/\\
  releases/latest/download/install.yaml`,
      },
      {
        id: 'resource',
        label: 'network.yaml',
        note: 'A VLAN the operator creates on the console and keeps in line.',
        code: `apiVersion: network.unifi.vcc.sh/v1alpha1
kind: Network
metadata:
  name: iot
  namespace: unifi-system
spec:
  forProvider:
    name: IoT
    management: GATEWAY
    vlanId: 30
    isolationEnabled: true
    ipv4Configuration:
      hostIpAddress: 10.0.30.1
      prefixLength: 24
      dhcpConfiguration:
        mode: SERVER
        ipAddressRange:
          start: 10.0.30.100
          stop: 10.0.30.250`,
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
