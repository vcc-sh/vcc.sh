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
    label: 'Kubernetes Operator',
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
        id: 'monitoring',
        label: 'helm + monitoring',
        note: 'The same install with the ServiceMonitor, Grafana dashboard and alert rules the chart ships. Needs the Prometheus Operator CRDs (kube-prometheus-stack).',
        code: `helm install unifi-operator \\
  oci://ghcr.io/vcc-sh/charts/unifi-operator \\
  --namespace unifi-system \\
  --create-namespace \\
  --set monitoring.serviceMonitor.enabled=true \\
  --set monitoring.dashboard.enabled=true \\
  --set monitoring.prometheusRule.enabled=true`,
      },
      {
        id: 'kubectl',
        label: 'kubectl',
        note: 'The same install without Helm, from the latest release.',
        code: `kubectl apply -f \\
  https://github.com/vcc-sh/unifi-operator/releases/latest/download/install.yaml`,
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
  managementPolicies: ["*"]
  forProvider:
    name: IoT
    enabled: true
    management: GATEWAY
    vlanId: 30
    isolationEnabled: true
    internetAccessEnabled: true
    mdnsForwardingEnabled: true
    zoneRef: { name: iot }
    ipv4Configuration:
      autoScaleEnabled: false
      hostIpAddress: 10.0.30.1
      prefixLength: 24
      dhcpConfiguration:
        mode: SERVER
        ipAddressRange: { start: 10.0.30.100, stop: 10.0.30.250 }
        leaseTimeSeconds: 86400
        pingConflictDetectionEnabled: true
        dnsServerIpAddressesOverride: [10.0.30.1]`,
      },
    ],
  },
]

export const installAnchor = (project: Project) => `install-${project.id}`
