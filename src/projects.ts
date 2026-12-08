// Everything the page knows about each project. Adding an entry to PROJECTS
// produces both its lit card on the rail in the hero and the section that card
// scrolls to; `id` is the anchor that ties the two together.
//
// `version` and `released` are written by hand on each release: the page is
// static and makes no requests of its own.

export interface Snippet {
  id: string
  label: string
  note: string
  code: string
}

export interface Feature {
  /** Short lead-in, set in the text colour. */
  lead: string
  text: string
}

export interface Project {
  /** Anchor of the project's section, so keep it URL-safe. */
  id: string
  name: string
  /** What kind of thing it is, e.g. "Kubernetes operator". */
  label: string
  /** The API group and version its resources live under. */
  apiGroup: string
  /** Latest release tag and its date, as shown on the hero and the panel. */
  version: string
  released: string
  /** Maturity, in a word the visitor can act on. */
  status: string
  /** What the project needs on the other end. */
  requires: string
  license: string
  /** Two lines shown on the project's card on the rail. */
  summary: string
  description: string
  features: Feature[]
  sourceUrl: string
  docsUrl: string
  installGuideUrl: string
  releasesUrl: string
  /** Trademark or affiliation note, if the project needs one. */
  disclaimer?: string
  /** Step 1: one tab per way of installing. */
  install: Snippet[]
  /** Step 2: what the operator needs before it can do anything. */
  connect: Snippet
  /** Step 3: a first resource. */
  declare: Snippet
}

export const PROJECTS: Project[] = [
  {
    id: 'unifi-operator',
    name: 'unifi-operator',
    label: 'Kubernetes operator',
    apiGroup: 'network.unifi.vcc.sh/v1alpha1',
    version: 'v0.1.3',
    released: '7 Dec 2026',
    status: 'pre-1.0',
    requires: 'UniFi Network 10.1+',
    license: 'Apache-2.0',
    summary:
      'Networks, Wi-Fi, firewall zones and policies, ACLs and DNS as custom resources. Adopts an existing site without changing it.',
    description:
      'Describe your network as custom resources, commit them to Git, and let the operator keep the controller in line. Drift is a condition on the resource, not a surprise.',
    features: [
      {
        lead: 'Nine managed kinds.',
        text: 'Networks, Wi-Fi, firewall zones and policies, ACLs, DNS policies and traffic lists, with Crossplane-style management and deletion policies.',
      },
      {
        lead: 'Adopt an existing site.',
        text: 'The companion CLI, unifictl, exports every object as YAML and imports it as resources that take ownership without changing anything.',
      },
      {
        lead: 'Observable from day one.',
        text: 'Prometheus metrics, a Grafana dashboard and alert rules ship in the chart, each behind a flag.',
      },
    ],
    sourceUrl: 'https://github.com/vcc-sh/unifi-operator',
    docsUrl: 'https://vcc-sh.github.io/unifi-operator/',
    installGuideUrl: 'https://vcc-sh.github.io/unifi-operator/getting-started/',
    releasesUrl: 'https://github.com/vcc-sh/unifi-operator/releases',
    disclaimer:
      'Not affiliated with or endorsed by Ubiquiti. UniFi is a trademark of Ubiquiti Inc.',
    install: [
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
    ],
    connect: {
      id: 'connect',
      label: 'Connect a console',
      note: 'The key comes from the console’s Integrations page. Ready=True on the ProviderConfig means the operator reached the console; the cluster must reach it on port 443.',
      code: `apiVersion: v1
kind: Secret
metadata: { name: unifi-console, namespace: unifi-system }
stringData:
  api-key: "<key from the console's Integrations page>"
---
apiVersion: unifi.vcc.sh/v1alpha1
kind: ProviderConfig
metadata: { name: default, namespace: unifi-system }
spec:
  console: https://192.0.2.1
  insecureSkipVerify: true   # factory self-signed certificate
  apiKeySecretRef: { name: unifi-console, key: api-key }`,
    },
    declare: {
      id: 'network',
      label: 'Declare a network',
      note: 'A VLAN the operator creates on the console and keeps in line. Rename it in the UI and UpToDate flips to False until the operator writes it back.',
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
  },
]

export const installAnchor = (project: Project) => `install-${project.id}`
