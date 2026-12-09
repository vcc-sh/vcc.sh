// Everything the page knows about each project. Adding an entry to PROJECTS
// produces both its lit card on the rail in the hero and the section that card
// scrolls to; `id` is the anchor that ties the two together.
//
// `version` and `released` are written by hand on each release: the page is
// static and makes no requests of its own.

export type Lang = 'yaml' | 'sh'

export interface Snippet {
  id: string
  lang: Lang
  label: string
  note: string
  code: string
}

export interface Feature {
  /** Short lead-in, set in the text colour. */
  lead: string
  text: string
}

export interface Release {
  /** Latest release tag and its date, as shown on the hero and the panel. */
  version: string
  released: string
  docsUrl: string
  installGuideUrl: string
  releasesUrl: string
  /** Step 1: one tab per way of installing. */
  install: Snippet[]
  /** Step 2: what the operator needs before it can do anything. */
  connect: Snippet
  /** Step 3: a first resource. */
  declare: Snippet
}

export interface Plan {
  /** What the first release will cover, as the kinds it ships. */
  kinds: string[]
  /** Short facts about the design, one line each. */
  notes: string[]
}

export interface Project {
  /** Anchor of the project's section, so keep it URL-safe. */
  id: string
  name: string
  /** What kind of thing it is, e.g. "Kubernetes operator". */
  label: string
  /** The API group and version its resources live under. */
  apiGroup: string
  /** Maturity, in a word the visitor can act on: "pre-1.0", "planned". */
  status: string
  /** What the project needs on the other end. */
  requires: string
  license: string
  /** Two lines shown on the project's card on the rail. */
  summary: string
  description: string
  features: Feature[]
  sourceUrl: string
  /** Trademark or affiliation note, if the project needs one. */
  disclaimer?: string
  /** A released project has an install panel; a planned one has a plan. */
  release?: Release
  plan?: Plan
}

export const PROJECTS: Project[] = [
  {
    id: 'unifi-operator',
    name: 'unifi-operator',
    label: 'Kubernetes operator',
    apiGroup: 'network.unifi.vcc.sh/v1alpha1',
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
    disclaimer:
      'Not affiliated with or endorsed by Ubiquiti. UniFi is a trademark of Ubiquiti Inc.',
    release: {
      version: 'v0.1.3',
      released: '7 Dec 2026',
      docsUrl: 'https://vcc-sh.github.io/unifi-operator/',
      installGuideUrl: 'https://vcc-sh.github.io/unifi-operator/getting-started/',
      releasesUrl: 'https://github.com/vcc-sh/unifi-operator/releases',
      install: [
        {
          id: 'helm',
          lang: 'sh',
          label: 'helm',
          note: 'Installs the CRDs, RBAC and the operator. Add --version to pin a release.',
          code: `helm install unifi-operator \\
  oci://ghcr.io/vcc-sh/charts/unifi-operator \\
  --namespace unifi-system \\
  --create-namespace`,
        },
        {
          id: 'monitoring',
          lang: 'sh',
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
          lang: 'sh',
          label: 'kubectl',
          note: 'The same install without Helm, from the latest release.',
          code: `kubectl apply -f \\
  https://github.com/vcc-sh/unifi-operator/releases/latest/download/install.yaml`,
        },
      ],
      connect: {
        id: 'connect',
        lang: 'yaml',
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
        lang: 'yaml',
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
  },
  {
    id: 'truenas-operator',
    name: 'truenas-operator',
    label: 'Kubernetes operator',
    apiGroup: 'truenas.vcc.sh/v1alpha1',
    status: 'pre-1.0',
    requires: 'TrueNAS 25.10',
    license: 'Apache-2.0',
    summary:
      'Datasets, shares, users, tasks, services and apps on a TrueNAS box as custom resources. Adopts an existing box without changing it.',
    description:
      'Describe a TrueNAS box as custom resources, commit them to Git, and let the operator keep the box in line. Datasets, replication, cron jobs, users, shares, services and apps stop being hand edits in the UI; drift is a condition on the resource, not a surprise.',
    features: [
      {
        lead: '82 managed kinds.',
        text: 'Generated from the TrueNAS API document itself, so every collection and settings service is a kind, with Crossplane-style management and deletion policies and an UpToDate drift condition. 67 are verified against a live box; the coverage table says which.',
      },
      {
        lead: 'Adopt an existing box.',
        text: 'The companion CLI, truenasctl, exports every object as YAML and imports it as resources that observe before they manage. Nothing is destroyed unless the resource asks for it in three places.',
      },
      {
        lead: 'Observable from day one.',
        text: 'Prometheus metrics, a Grafana dashboard and alert rules ship in the chart, each behind a flag.',
      },
    ],
    sourceUrl: 'https://github.com/vcc-sh/truenas-operator',
    disclaimer:
      'Not affiliated with or endorsed by iXsystems. TrueNAS is a trademark of iXsystems, Inc.',
    release: {
      version: 'v0.1.0',
      released: '9 Dec 2026',
      docsUrl: 'https://vcc-sh.github.io/truenas-operator/',
      installGuideUrl: 'https://vcc-sh.github.io/truenas-operator/getting-started/',
      releasesUrl: 'https://github.com/vcc-sh/truenas-operator/releases',
      install: [
        {
          id: 'helm',
          lang: 'sh',
          label: 'helm',
          note: 'Installs the CRDs, RBAC and the operator. Add --version to pin a release.',
          code: `helm install truenas-operator \\
  oci://ghcr.io/vcc-sh/charts/truenas-operator \\
  --namespace truenas-system \\
  --create-namespace`,
        },
        {
          id: 'monitoring',
          lang: 'sh',
          label: 'helm + monitoring',
          note: 'The same install with the ServiceMonitor, Grafana dashboard and alert rules the chart ships. Needs the Prometheus Operator CRDs (kube-prometheus-stack).',
          code: `helm install truenas-operator \\
  oci://ghcr.io/vcc-sh/charts/truenas-operator \\
  --namespace truenas-system \\
  --create-namespace \\
  --set monitoring.serviceMonitor.enabled=true \\
  --set monitoring.dashboard.enabled=true \\
  --set monitoring.prometheusRule.enabled=true`,
        },
        {
          id: 'kubectl',
          lang: 'sh',
          label: 'kubectl',
          note: 'The same install without Helm, from the latest release.',
          code: `kubectl apply -f \\
  https://github.com/vcc-sh/truenas-operator/releases/latest/download/install.yaml`,
        },
      ],
      connect: {
        id: 'connect',
        lang: 'yaml',
        label: 'Connect a box',
        note: 'An API key bound to a user made for the operator, created under Credentials in the TrueNAS UI; the roles reference in the docs lists what that user needs. Ready=True on the ProviderConfig means the operator reached the box over HTTPS.',
        code: `apiVersion: v1
kind: Secret
metadata: { name: truenas-box, namespace: truenas-system }
stringData:
  api-key: "<key created under Credentials in the TrueNAS UI>"
---
apiVersion: truenas.vcc.sh/v1alpha1
kind: ProviderConfig
metadata: { name: default, namespace: truenas-system }
spec:
  url: https://192.0.2.10
  username: k8s-operator          # the user the key belongs to
  insecureSkipVerify: true        # factory self-signed certificate
  apiKeySecretRef: { name: truenas-box, key: api-key }`,
      },
      declare: {
        id: 'dataset',
        lang: 'yaml',
        label: 'Declare a dataset',
        note: 'A dataset the operator creates on the box and keeps in line. Change its compression in the UI and UpToDate flips to False until the operator writes it back. Deleting the resource leaves the data: Orphan is the default, and Delete also needs explicit delete options.',
        code: `apiVersion: storage.truenas.vcc.sh/v1alpha1
kind: Dataset
metadata:
  name: media
  namespace: truenas-system
spec:
  managementPolicies: ["*"]
  deletionPolicy: Orphan
  forProvider:
    name: tank/media
    compression: ZSTD
    atime: "OFF"
    recordsize: 1M
    comments: Movies and shows`,
      },
    },
  },
]

export const installAnchor = (project: Project) => `install-${project.id}`
