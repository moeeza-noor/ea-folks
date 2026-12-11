export type ServiceVisual = "strategy" | "practice" | "assessment" | "roadmap" | "portfolio" | "advisory" | "governance";

export type Service = {
  id: string;
  number: string;
  name: string;
  short: string;
  lead: string;
  description: string;
  includes: string[];
  deliverables: string[];
  outcomes: string[];
  whenToEngage: string;
  visual: ServiceVisual;
};

export const services: Service[] = [
  {
    id: "ea-strategy",
    number: "01",
    name: "Enterprise Architecture Strategy",
    short: "EA Strategy",
    lead: "An enterprise-wide architectural vision, aligned with business strategy.",
    description:
      "We define where your architecture needs to go and why: the vision, principles and target state that turn business strategy into coherent technology direction.",
    includes: [
      "EA vision and principles",
      "Target-state architecture",
      "Maturity assessment",
      "Enterprise architecture roadmap",
    ],
    deliverables: [
      "Architecture vision",
      "Principles catalog",
      "Multi-year EA roadmap",
    ],
    outcomes: [
      "A shared direction understood by business and IT leadership",
      "Investment decisions anchored to strategy, not individual projects",
    ],
    whenToEngage: "A new strategy, merger, regulatory shift or major program is about to begin.",
    visual: "strategy",
  },
  {
    id: "ea-practice",
    number: "02",
    name: "Enterprise Architecture Practice Establishment",
    short: "EA Practice",
    lead: "Establish or strengthen the Enterprise Architecture function itself.",
    description:
      "We design the operating model, governance and processes that let your team deliver architecture with authority and pace, using just-enough, just-in-time artifacts.",
    includes: [
      "EA operating model",
      "Roles and responsibilities",
      "Architecture review boards",
      "Processes, standards and repository",
    ],
    deliverables: [
      "EA charter & operating model",
      "Review board terms of reference",
      "Repository & metamodel approach",
    ],
    outcomes: [
      "An EA function with a clear mandate",
      "Consistent reviews across projects and vendors",
    ],
    whenToEngage: "You have architects but no practice, or a practice that produces documents rather than decisions.",
    visual: "practice",
  },
  {
    id: "current-state",
    number: "03",
    name: "Current-State Architecture Assessment",
    short: "Current-State Assessment",
    lead: "Understand the business and technology environment as it really is.",
    description:
      "An honest baseline of capabilities, applications and technology that reveals the gaps, overlaps, risks and technical debt behind every future decision.",
    includes: [
      "Business capability assessment",
      "Application landscape assessment",
      "Technology landscape assessment",
      "Gaps and technical debt",
    ],
    deliverables: [
      "As-is architecture views",
      "Capability heat map",
      "Gap, risk & debt register",
    ],
    outcomes: [
      "A fact-based picture leadership can act on",
      "A credible starting point for target-state design",
    ],
    whenToEngage: "Leadership lacks a reliable view of the landscape, or a transformation needs an evidence-based start.",
    visual: "assessment",
  },
  {
    id: "target-state",
    number: "04",
    name: "Target-State Architecture & Roadmap",
    short: "Target State & Roadmap",
    lead: "Translate business requirements into a practical target architecture.",
    description:
      "The target architecture and the route to it: transition states, dependencies and prioritized initiatives, so transformation is sequenced and fundable.",
    includes: [
      "Target architecture design",
      "Gap analysis",
      "Transition architectures",
      "Dependency mapping",
    ],
    deliverables: [
      "To-be architecture views",
      "Transition architectures",
      "Sequenced roadmap",
    ],
    outcomes: [
      "A target state business and IT both recognize",
      "Initiatives sequenced by value, dependency and risk",
    ],
    whenToEngage: "There is clear ambition but no agreed, sequenced path to get there.",
    visual: "roadmap",
  },
  {
    id: "apm",
    number: "05",
    name: "Application Portfolio Rationalization",
    short: "Application Rationalization",
    lead: "Assess and optimize the application landscape.",
    description:
      "We assess each application's business value and technical fit to decide what to keep, invest in, migrate or retire.",
    includes: [
      "Application inventory",
      "Business value & technical fit",
      "Redundancy analysis",
      "Modernization recommendations",
    ],
    deliverables: [
      "Value × fit portfolio matrix",
      "Overlap analysis",
      "Rationalization roadmap",
    ],
    outcomes: [
      "A smaller, clearer portfolio aligned to capabilities",
      "Lower licensing, integration and support overhead",
    ],
    whenToEngage: "The portfolio has grown through projects, acquisitions or vendor-led choices and now constrains change.",
    visual: "portfolio",
  },
  {
    id: "advisory",
    number: "06",
    name: "Technology & IT Advisory",
    short: "Technology & IT Advisory",
    lead: "Independent architectural guidance for major technology decisions.",
    description:
      "Product-independent advice for high-stakes technology decisions, from cloud models to integration strategy, tested against your architecture.",
    includes: [
      "Technology strategy and selection",
      "Cloud and hybrid architecture",
      "Infrastructure modernization",
      "Integration strategy",
    ],
    deliverables: [
      "Options analysis & recommendation",
      "Evaluation criteria",
      "Integration reference architecture",
    ],
    outcomes: [
      "Decisions grounded in architecture, not vendor narratives",
      "A rationale you can defend to boards and regulators",
    ],
    whenToEngage: "A major platform choice, cloud move or core replacement is on the table.",
    visual: "advisory",
  },
  {
    id: "governance",
    number: "07",
    name: "Architecture Governance & Assurance",
    short: "Governance & Assurance",
    lead: "Maintain architectural consistency and control over time.",
    description:
      "Reviews, standards, compliance checkpoints and decision records that keep projects aligned without slowing them down.",
    includes: [
      "Governance framework",
      "Review mechanisms",
      "Compliance & design assurance",
      "Decision management",
    ],
    deliverables: [
      "Governance framework",
      "Design review checklists",
      "Decision record (ADR) log",
    ],
    outcomes: [
      "Projects that converge on the target architecture",
      "Evidence of control for auditors and regulators",
    ],
    whenToEngage: "Projects routinely bypass architecture, or a critical program needs assurance.",
    visual: "governance",
  },
];
