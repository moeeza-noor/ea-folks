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
    summary: "Understand strategy, priorities, systems and architectural challenges.",
    inputs: ["Business strategy & priorities", "Stakeholder perspectives"],
    activities: ["Executive & stakeholder interviews", "Scope and drivers definition"],
    outputs: ["Architecture drivers & scope", "Stakeholder map"],
    value: "Agreement on the problem before effort goes into solving it.",
  },
  {
    number: "02",
    id: "assess",
    name: "Assess",
    summary: "Assess the current state: gaps, dependencies, risks and opportunities.",
    inputs: ["Capability, application & technology inventories", "Operational and incident data"],
    activities: ["Current-state modeling", "Capability & portfolio assessment"],
    outputs: ["As-is architecture views", "Heat maps & gap register"],
    value: "An evidence-based baseline replaces assumptions and anecdote.",
  },
  {
    number: "03",
    id: "architect",
    name: "Architect",
    summary: "Define the target architecture, principles and standards.",
    inputs: ["Assessment findings", "Strategic objectives"],
    activities: ["Principles & standards definition", "Target-state design across domains"],
    outputs: ["Target architecture", "Principles & standards"],
    value: "A coherent destination that business and technology leaders both recognize.",
  },
  {
    number: "04",
    id: "transform",
    name: "Transform",
    summary: "Build roadmaps, transition states and prioritized initiatives.",
    inputs: ["Target architecture", "Constraints: budget, capacity, risk"],
    activities: ["Transition architecture design", "Dependency and sequencing analysis"],
    outputs: ["Transition architectures", "Sequenced roadmap"],
    value: "Transformation becomes a series of fundable, lower-risk steps.",
  },
  {
    number: "05",
    id: "govern",
    name: "Govern",
    summary: "Govern change through reviews and continuous alignment.",
    inputs: ["Roadmap & principles", "Project and vendor pipeline"],
    activities: ["Review board set-up", "Design assurance & compliance checks"],
    outputs: ["Governance framework", "ADR log & standards register"],
    value: "Every project moves the enterprise toward its target.",
  },
];

export const engagementPrinciples = [
  {
    title: "Tailored, not templated",
    text: "Not every engagement needs all five stages. Scope follows the decision in front of you.",
  },
  {
    title: "Just-enough, just-in-time artifacts",
    text: "Artifacts exist to support decisions. We produce what is needed, when it is needed.",
  },
  {
    title: "Standards-based, pragmatically applied",
    text: "TOGAF, Zachman, TM Forum, BIAN and OEAF, adapted to context rather than imposed.",
  },
];
