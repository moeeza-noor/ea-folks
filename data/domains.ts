export type DomainId = "business" | "data" | "application" | "technology" | "security" | "governance";

export type Domain = {
  id: DomainId;
  name: string;
  short: string;
  code: string;
  question: string;
  summary: string;
  contribution: string;
  responsibilities: string[];
  deliverables: string[];
  relations: { to: DomainId; verb: string; detail: string }[];
};

export const domains: Domain[] = [
  {
    id: "business",
    name: "Business Architecture",
    short: "Business",
    code: "BA",
    question: "What does the enterprise need to be able to do — and why?",
    summary:
      "Translates strategy into the capabilities, value streams, processes and operating model the organization needs. It is the anchor every other domain aligns to.",
    contribution:
      "Gives executives a stable, technology-neutral picture of the enterprise, so investment decisions are made against business capabilities rather than individual systems.",
    responsibilities: [
      "Business strategy alignment",
      "Business capability mapping",
      "Organizational structure",
      "Value streams",
      "Business processes",
      "Operating models",
    ],
    deliverables: ["Capability map & heat map", "Value stream maps", "Target operating model", "Process architecture"],
    relations: [
      { to: "data", verb: "defines information needs for", detail: "Each capability and process declares the information it creates and consumes." },
      { to: "application", verb: "is enabled by", detail: "Applications are assessed by the capabilities they support, not by their features." },
      { to: "governance", verb: "sets the priorities of", detail: "Architecture decisions are weighed against business outcomes and value." },
    ],
  },
  {
    id: "data",
    name: "Data Architecture",
    short: "Data",
    code: "DA",
    question: "What information does the enterprise rely on, and who owns it?",
    summary:
      "Defines the enterprise's information assets — their structure, ownership, quality, flow and lifecycle — so information can be trusted and shared.",
    contribution:
      "Breaks down data silos and gives the organization one consistent view of customers, products, services and operations.",
    responsibilities: [
      "Enterprise data models",
      "Data governance",
      "Data integration",
      "Data flows",
      "Information management",
      "Data architecture principles",
    ],
    deliverables: ["Conceptual & logical data models", "Data ownership matrix", "Information flow diagrams", "Data governance framework"],
    relations: [
      { to: "business", verb: "serves", detail: "Information entities map directly to capabilities and processes." },
      { to: "application", verb: "is created and used by", detail: "Applications become systems of record or consumers for each data entity." },
      { to: "security", verb: "is classified and protected by", detail: "Classification drives encryption, access and retention controls." },
    ],
  },
  {
    id: "application",
    name: "Application Architecture",
    short: "Applications",
    code: "AA",
    question: "Which systems realize our capabilities, and how do they fit together?",
    summary:
      "Shapes the application portfolio — what exists, what it does, how it integrates and how it should evolve — into a coherent target landscape.",
    contribution:
      "Reduces duplication and integration complexity while ensuring every application earns its place by supporting a business capability.",
    responsibilities: [
      "Application portfolio assessment",
      "Application rationalization",
      "Application integration",
      "Application dependencies",
      "Application lifecycle management",
      "Target application architecture",
    ],
    deliverables: ["Application inventory & portfolio map", "Integration architecture", "Dependency views", "Rationalization roadmap"],
    relations: [
      { to: "business", verb: "enables", detail: "Each application is traced to the capabilities it supports." },
      { to: "data", verb: "creates and consumes", detail: "Systems of record are defined per information entity." },
      { to: "technology", verb: "runs on", detail: "Hosting, platform and runtime requirements flow down to infrastructure." },
    ],
  },
  {
    id: "technology",
    name: "Technology Architecture",
    short: "Technology",
    code: "TA",
    question: "What platforms and infrastructure will reliably run the enterprise?",
    summary:
      "Defines the infrastructure, platforms, networks and hosting models — on-premises, hybrid and multi-cloud — together with the standards that keep them coherent.",
    contribution:
      "Turns technology from an accumulation of products into a governed platform with clear standards, lifecycle plans and deployment blueprints.",
    responsibilities: [
      "Infrastructure architecture",
      "Cloud and hybrid environments",
      "Network architecture",
      "Platform architecture",
      "Technology standards",
      "Technology lifecycle planning",
    ],
    deliverables: ["Technology reference model", "Deployment blueprints", "Hosting fitment analysis", "Standards & lifecycle register"],
    relations: [
      { to: "application", verb: "hosts", detail: "Platforms are sized and selected for the application landscape they carry." },
      { to: "security", verb: "is hardened by", detail: "Infrastructure implements network segmentation, resilience and controls." },
      { to: "governance", verb: "is standardized by", detail: "Technology standards and lifecycles are decided through governance." },
    ],
  },
  {
    id: "security",
    name: "Security Architecture",
    short: "Security",
    code: "SA",
    question: "How is the enterprise protected — by design, not as an afterthought?",
    summary:
      "Embeds security, identity and risk controls across every layer, aligned to the organization's risk appetite and regulatory obligations.",
    contribution:
      "Makes security a design property of the architecture, so regulated organizations can move quickly without increasing exposure.",
    responsibilities: [
      "Enterprise security architecture",
      "Identity and access architecture",
      "Security controls",
      "Risk alignment",
      "Security-by-design principles",
    ],
    deliverables: ["Security reference architecture", "Identity & access model", "Control framework mapping", "Zero-trust principles"],
    relations: [
      { to: "data", verb: "protects", detail: "Controls are applied according to data classification." },
      { to: "technology", verb: "is implemented in", detail: "Network, platform and identity services enforce the controls." },
      { to: "governance", verb: "reports risk to", detail: "Security exceptions and risks are decided through governance." },
    ],
  },
  {
    id: "governance",
    name: "Architecture Governance",
    short: "Governance",
    code: "AG",
    question: "How do we keep decisions aligned as the enterprise changes?",
    summary:
      "Provides the principles, standards, review processes and decision records that keep architecture coherent across projects, vendors and years.",
    contribution:
      "Ensures the target architecture is actually realized — and that every project leaves the enterprise more aligned, not less.",
    responsibilities: [
      "Architecture principles",
      "Standards and policies",
      "Architecture review processes",
      "Architecture decision records",
      "Technology governance",
      "Compliance alignment",
    ],
    deliverables: ["Architecture principles", "Architecture review board charter", "Decision record (ADR) log", "Compliance checkpoints"],
    relations: [
      { to: "business", verb: "is accountable to", detail: "Governance exists to protect business outcomes and investment." },
      { to: "application", verb: "reviews", detail: "Solution designs are assessed against the target architecture." },
      { to: "technology", verb: "sets standards for", detail: "Approved technologies, patterns and lifecycles are maintained." },
      { to: "security", verb: "enforces", detail: "Security principles are part of every design review." },
    ],
  },
];

export const domainById = Object.fromEntries(domains.map((d) => [d.id, d])) as Record<DomainId, Domain>;
