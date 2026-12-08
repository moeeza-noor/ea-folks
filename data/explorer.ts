/* Content model for the Interactive Enterprise Architecture Explorer.
   Layers → components → relationships. Views and the illustrative scenario
   are expressed as selections over the same model, so the diagram stays one
   consistent architecture regardless of the perspective chosen. */

export type LayerId = "strategy" | "business" | "information" | "application" | "technology" | "governance";

export type Layer = { id: LayerId; code: string; label: string };
export type ArchNode = { id: string; layer: LayerId; label: string; kind: string };
export type Edge = [string, string];

export const layers: Layer[] = [
  { id: "strategy", code: "L0", label: "Strategy" },
  { id: "business", code: "L1", label: "Business" },
  { id: "information", code: "L2", label: "Information" },
  { id: "application", code: "L3", label: "Applications" },
  { id: "technology", code: "L4", label: "Technology" },
  { id: "governance", code: "L5", label: "Security & Governance" },
];

export const nodes: ArchNode[] = [
  { id: "s-growth", layer: "strategy", label: "Grow retail customer base", kind: "Objective" },
  { id: "s-digital", layer: "strategy", label: "Digital-first channels", kind: "Objective" },
  { id: "s-efficiency", layer: "strategy", label: "Operational efficiency", kind: "Driver" },
  { id: "s-compliance", layer: "strategy", label: "Regulatory confidence", kind: "Driver" },

  { id: "b-onboarding", layer: "business", label: "Customer Onboarding", kind: "Capability" },
  { id: "b-kyc", layer: "business", label: "Customer Due Diligence", kind: "Capability" },
  { id: "b-account", layer: "business", label: "Account Origination", kind: "Capability" },
  { id: "b-stream", layer: "business", label: "Acquire → Activate", kind: "Value stream" },
  { id: "b-process", layer: "business", label: "e-KYC verification", kind: "Process" },
  { id: "b-opmodel", layer: "business", label: "Branch & digital operating model", kind: "Operating model" },

  { id: "d-customer", layer: "information", label: "Customer profile", kind: "Data entity" },
  { id: "d-kyc", layer: "information", label: "KYC evidence", kind: "Data entity" },
  { id: "d-consent", layer: "information", label: "Consent records", kind: "Data entity" },
  { id: "d-account", layer: "information", label: "Account & product", kind: "Data entity" },
  { id: "d-owner", layer: "information", label: "Data ownership & quality", kind: "Data governance" },

  { id: "a-onboard", layer: "application", label: "Digital onboarding app", kind: "Channel" },
  { id: "a-idv", layer: "application", label: "Identity verification service", kind: "Service" },
  { id: "a-api", layer: "application", label: "API & integration layer", kind: "Integration" },
  { id: "a-core", layer: "application", label: "Core banking system", kind: "System of record" },
  { id: "a-crm", layer: "application", label: "CRM", kind: "Application" },

  { id: "t-cloud", layer: "technology", label: "Hybrid cloud platform", kind: "Hosting" },
  { id: "t-platform", layer: "technology", label: "Container & API platform", kind: "Platform" },
  { id: "t-network", layer: "technology", label: "Network & connectivity", kind: "Network" },
  { id: "t-dc", layer: "technology", label: "Primary & DR data centers", kind: "Infrastructure" },
  { id: "t-standards", layer: "technology", label: "Technology standards", kind: "Standards" },

  { id: "g-iam", layer: "governance", label: "Identity & access management", kind: "Security" },
  { id: "g-aml", layer: "governance", label: "AML & sanctions controls", kind: "Control" },
  { id: "g-policy", layer: "governance", label: "Policies & compliance", kind: "Compliance" },
  { id: "g-principles", layer: "governance", label: "Architecture principles", kind: "Governance" },
  { id: "g-arb", layer: "governance", label: "Architecture review board", kind: "Governance" },
  { id: "g-risk", layer: "governance", label: "Risk & control register", kind: "Risk" },
];

export const edges: Edge[] = [
  ["s-growth", "b-onboarding"],
  ["s-digital", "b-onboarding"],
  ["s-digital", "b-stream"],
  ["s-efficiency", "b-opmodel"],
  ["s-efficiency", "b-process"],
  ["s-compliance", "b-kyc"],
  ["s-growth", "b-account"],

  ["b-onboarding", "d-customer"],
  ["b-onboarding", "d-consent"],
  ["b-kyc", "d-kyc"],
  ["b-process", "d-kyc"],
  ["b-account", "d-account"],
  ["b-opmodel", "d-owner"],
  ["b-stream", "d-customer"],

  ["d-customer", "a-onboard"],
  ["d-customer", "a-crm"],
  ["d-consent", "a-onboard"],
  ["d-kyc", "a-idv"],
  ["d-account", "a-core"],
  ["d-account", "a-api"],
  ["d-owner", "a-core"],

  ["a-onboard", "t-cloud"],
  ["a-onboard", "t-platform"],
  ["a-idv", "t-platform"],
  ["a-api", "t-platform"],
  ["a-api", "t-network"],
  ["a-core", "t-dc"],
  ["a-crm", "t-cloud"],

  ["t-cloud", "g-policy"],
  ["t-platform", "g-iam"],
  ["t-network", "g-iam"],
  ["t-dc", "g-risk"],
  ["t-standards", "g-arb"],
  ["t-standards", "g-principles"],
  ["t-cloud", "g-aml"],
];

export type ViewId = "all" | "business" | "information" | "application" | "technology" | "governance";

export type View = {
  id: ViewId;
  label: string;
  stakeholder: string;
  focus: string[];
  context: string[];
  description: string;
  concerns: string[];
  influence: string;
};

const ids = (layer: LayerId) => nodes.filter((n) => n.layer === layer).map((n) => n.id);

export const views: View[] = [
  {
    id: "all",
    label: "Whole enterprise",
    stakeholder: "Executive leadership",
    focus: [],
    context: nodes.map((n) => n.id),
    description:
      "Every layer, every relationship. A change anywhere in this model can be traced upward to the objective it serves and downward to the platforms and controls it depends on.",
    concerns: ["Alignment", "Investment priorities", "Transformation risk"],
    influence:
      "This traceability is the core value of Enterprise Architecture: decisions stop being isolated and start being consequences of strategy.",
  },
  {
    id: "business",
    label: "Business view",
    stakeholder: "CEO, COO, business heads",
    focus: [...ids("strategy"), ...ids("business")],
    context: [],
    description:
      "Strategy, business capabilities, value streams, processes and the operating model — the stable description of what the enterprise does, independent of the systems it uses today.",
    concerns: ["Strategy", "Business capabilities", "Value streams", "Business processes", "Operating model"],
    influence:
      "A change in strategic priority re-weights capabilities. Those weights then decide which data, applications and platforms deserve investment first.",
  },
  {
    id: "information",
    label: "Information view",
    stakeholder: "CDO, data owners, risk",
    focus: ids("information"),
    context: ["b-onboarding", "b-kyc", "b-account", "b-process", "a-onboard", "a-core", "a-idv", "a-crm"],
    description:
      "Data entities, information flows, ownership and governance — what the enterprise knows, where it is mastered and who is accountable for its quality.",
    concerns: ["Data entities", "Information flows", "Data ownership", "Data governance"],
    influence:
      "Deciding where customer data is mastered determines integration patterns, the application that is the system of record, and the security controls required.",
  },
  {
    id: "application",
    label: "Application view",
    stakeholder: "CIO, application owners",
    focus: ids("application"),
    context: ["d-customer", "d-kyc", "d-account", "d-consent", "t-platform", "t-cloud", "t-dc"],
    description:
      "Business applications, application services, integrations and dependencies — how the portfolio realizes capabilities and where it duplicates or fragments them.",
    concerns: ["Business applications", "Application services", "System integrations", "Application dependencies"],
    influence:
      "Rationalizing one application changes data ownership, integration contracts and infrastructure demand — the dependency view shows the blast radius before it happens.",
  },
  {
    id: "technology",
    label: "Technology view",
    stakeholder: "CTO, infrastructure, operations",
    focus: ids("technology"),
    context: ["a-onboard", "a-idv", "a-api", "a-core", "a-crm", "g-iam", "g-policy", "g-risk"],
    description:
      "Infrastructure, cloud platforms, networks, hosting environments and technology standards — the foundations that every application runs on.",
    concerns: ["Infrastructure", "Cloud platforms", "Networks", "Hosting environments", "Technology standards"],
    influence:
      "Choosing a hybrid cloud model affects data residency, resilience design, security controls and the operating model needed to run it.",
  },
  {
    id: "governance",
    label: "Governance view",
    stakeholder: "Architecture board, CISO, compliance",
    focus: ids("governance"),
    context: ["t-standards", "t-cloud", "t-platform", "t-network", "t-dc", "s-compliance"],
    description:
      "Architecture principles, policies, compliance, risk and architecture review — the mechanisms that keep every other view aligned over time.",
    concerns: ["Architecture principles", "Policies", "Compliance", "Risk", "Architecture review"],
    influence:
      "A single principle — for example ‘reuse before buy, buy before build’ — shapes hundreds of downstream decisions across applications and technology.",
  },
];

export type ScenarioStep = { title: string; layer: LayerId; nodes: string[]; text: string };

export const scenario: { title: string; intro: string; steps: ScenarioStep[] } = {
  title: "A bank introduces digital customer onboarding",
  intro:
    "Illustrative scenario — not a client engagement. It shows how one business objective is traced through every architecture domain before a single system is procured.",
  steps: [
    {
      title: "Strategic objective",
      layer: "strategy",
      nodes: ["s-growth", "s-digital", "s-compliance"],
      text: "The bank wants to acquire retail customers through digital channels, without weakening its regulatory position. The objective is recorded with measurable outcomes before solutions are discussed.",
    },
    {
      title: "Capabilities & processes",
      layer: "business",
      nodes: ["b-onboarding", "b-kyc", "b-account", "b-stream", "b-process"],
      text: "Architecture identifies the capabilities involved — Customer Onboarding, Customer Due Diligence and Account Origination — and redesigns the Acquire-to-Activate value stream and its e-KYC process.",
    },
    {
      title: "Customer information",
      layer: "information",
      nodes: ["d-customer", "d-kyc", "d-consent", "d-account"],
      text: "Customer profile, KYC evidence, consent and account data are defined, with a single system of record for each and clear data ownership — avoiding yet another copy of the customer.",
    },
    {
      title: "Onboarding applications",
      layer: "application",
      nodes: ["a-onboard", "a-idv"],
      text: "A digital onboarding channel and an identity verification service are positioned in the portfolio — reusing existing services where they already exist instead of buying overlapping products.",
    },
    {
      title: "Core banking integration",
      layer: "application",
      nodes: ["a-api", "a-core", "a-crm"],
      text: "Accounts are opened in the core banking system through a governed API and integration layer, and the customer relationship is synchronized with CRM — no point-to-point shortcuts.",
    },
    {
      title: "Infrastructure",
      layer: "technology",
      nodes: ["t-cloud", "t-platform", "t-network", "t-dc"],
      text: "Hosting is decided by fitment analysis: digital front-ends on a hybrid cloud and container platform, the core remaining in primary and DR data centers, connected through secured networks.",
    },
    {
      title: "Identity, security & compliance",
      layer: "governance",
      nodes: ["g-iam", "g-aml", "g-policy"],
      text: "Identity and access management, AML and sanctions screening and regulatory requirements are designed in as controls — security by design rather than a late-stage audit finding.",
    },
    {
      title: "Architecture governance",
      layer: "governance",
      nodes: ["g-arb", "g-principles", "g-risk", "t-standards"],
      text: "The solution is reviewed by the architecture board against principles and standards; decisions are recorded and residual risks registered, so the next initiative builds on this one.",
    },
  ],
};

export const nodeById = Object.fromEntries(nodes.map((n) => [n.id, n])) as Record<string, ArchNode>;
