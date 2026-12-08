export type Stage = {
  number: string;
  id: string;
  name: string;
  summary: string;
  inputs: string[];
  activities: string[];
  outputs: string[];
  value: string;
};

export const stages: Stage[] = [
  {
    number: "01",
    id: "discover",
    name: "Discover",
    summary: "Understand business strategy, organizational priorities, existing systems and architectural challenges.",
    inputs: ["Business strategy & priorities", "Stakeholder perspectives", "Existing documentation"],
    activities: ["Executive & stakeholder interviews", "Scope and drivers definition", "Architecture context mapping"],
    outputs: ["Architecture drivers & scope", "Stakeholder map", "Engagement plan"],
    value: "Everyone agrees on the problem worth solving before effort is spent solving it.",
  },
  {
    number: "02",
    id: "assess",
    name: "Assess",
    summary: "Evaluate current-state architecture and identify gaps, dependencies, risks and opportunities.",
    inputs: ["Capability, application & technology inventories", "Operational and incident data", "Drivers from Discover"],
    activities: ["Current-state modeling", "Capability & portfolio assessment", "Gap, risk and technical-debt analysis"],
    outputs: ["As-is architecture views", "Heat maps & gap register", "Opportunity shortlist"],
    value: "An evidence-based baseline replaces assumptions and anecdote.",
  },
  {
    number: "03",
    id: "architect",
    name: "Architect",
    summary: "Define the target-state architecture, architectural principles, standards and design direction.",
    inputs: ["Assessment findings", "Strategic objectives", "Applicable standards and regulation"],
    activities: ["Principles & standards definition", "Target-state design across domains", "Options and trade-off analysis"],
    outputs: ["Target architecture", "Principles & standards", "Key architecture decisions"],
    value: "A coherent destination that business and technology leaders both recognize.",
  },
  {
    number: "04",
    id: "transform",
    name: "Transform",
    summary: "Develop actionable roadmaps, transition architectures and prioritized transformation initiatives.",
    inputs: ["Target architecture", "Constraints: budget, capacity, risk", "Programme portfolio"],
    activities: ["Transition architecture design", "Dependency and sequencing analysis", "Initiative prioritization"],
    outputs: ["Transition architectures", "Sequenced roadmap", "Initiative portfolio"],
    value: "Transformation becomes a series of fundable, lower-risk steps.",
  },
  {
    number: "05",
    id: "govern",
    name: "Govern",
    summary: "Establish architecture governance, review mechanisms and continuous alignment.",
    inputs: ["Roadmap & principles", "Project and vendor pipeline", "Risk & compliance obligations"],
    activities: ["Review board set-up", "Design assurance & compliance checks", "Decision records and roadmap refresh"],
    outputs: ["Governance framework", "ADR log & standards register", "Architecture KPIs"],
    value: "Every project moves the enterprise toward its target — and the architecture stays current.",
  },
];

export const engagementPrinciples = [
  {
    title: "Tailored, not templated",
    text: "Not every engagement passes through all five stages, or in the same depth. Scope follows the organization's need — an advisory decision may take weeks; establishing a practice takes longer.",
  },
  {
    title: "Just-enough, just-in-time artifacts",
    text: "Architecture artifacts exist to support decisions. We produce what is needed, when it is needed — and avoid documentation that no one will use.",
  },
  {
    title: "Standards-based, pragmatically applied",
    text: "We draw on TOGAF, Zachman, TM Forum, BIAN and the Oracle Enterprise Architecture Framework, adapting them to context instead of imposing a framework for its own sake.",
  },
];
