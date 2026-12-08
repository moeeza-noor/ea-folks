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
      "We help leadership define where the enterprise's architecture needs to go and why — establishing the vision, principles and target state that turn business strategy into coherent technology direction.",
    includes: [
      "Enterprise Architecture vision",
      "Architecture principles",
      "Target-state architecture",
      "Architecture maturity assessment",
      "Enterprise architecture roadmap",
    ],
    deliverables: ["Architecture vision document", "Principles catalog with rationale & implications", "Maturity baseline", "Multi-year EA roadmap"],
    outcomes: [
      "A shared architectural direction understood by business and IT leadership",
      "Investment decisions anchored to strategy rather than individual projects",
      "A clear baseline to measure architecture maturity over time",
    ],
    whenToEngage: "A new strategy, a merger, a regulatory shift or a large transformation program is about to begin.",
    visual: "strategy",
  },
  {
    id: "ea-practice",
    number: "02",
    name: "Enterprise Architecture Practice Establishment",
    short: "EA Practice",
    lead: "Establish or strengthen the Enterprise Architecture function itself.",
    description:
      "Architecture only creates value if it is practised consistently. We design the EA operating model, governance and processes that let an internal team deliver architecture with authority and pace — with just-enough, just-in-time artifacts.",
    includes: [
      "EA operating model",
      "Architecture governance structure",
      "Architecture roles and responsibilities",
      "Architecture review boards",
      "EA processes and standards",
      "Architecture repository approach",
    ],
    deliverables: ["EA charter & operating model", "RACI for architecture roles", "Architecture review board terms of reference", "Repository & metamodel approach"],
    outcomes: [
      "An EA function with a clear mandate and engagement model",
      "Consistent architecture reviews across projects and vendors",
      "Architecture knowledge retained in a usable repository, not in individuals",
    ],
    whenToEngage: "The organization has architects but no practice — or a practice that produces documents rather than decisions.",
    visual: "practice",
  },
  {
    id: "current-state",
    number: "03",
    name: "Current-State Architecture Assessment",
    short: "Current-State Assessment",
    lead: "Understand the business and technology environment as it really is.",
    description:
      "Before deciding where to go, an enterprise needs an honest baseline. We assess capabilities, applications and technology together to reveal the gaps, overlaps, risks and technical debt that shape every future decision.",
    includes: [
      "Current-state assessment",
      "Application landscape assessment",
      "Technology landscape assessment",
      "Business capability assessment",
      "Architecture gaps",
      "Technical debt identification",
    ],
    deliverables: ["As-is architecture views", "Capability heat map", "Landscape & dependency maps", "Gap, risk and technical debt register"],
    outcomes: [
      "A fact-based picture of the enterprise that leadership can act on",
      "Visibility of duplicated capabilities, fragile dependencies and hidden cost",
      "A credible starting point for target-state design",
    ],
    whenToEngage: "Leadership lacks a reliable view of the landscape, or a transformation needs an evidence-based starting point.",
    visual: "assessment",
  },
  {
    id: "target-state",
    number: "04",
    name: "Target-State Architecture & Roadmap",
    short: "Target State & Roadmap",
    lead: "Translate business requirements into a practical target architecture.",
    description:
      "We design the target architecture and the route to it — transition states, dependencies and prioritized initiatives — so transformation is sequenced, fundable and realistic rather than a single leap.",
    includes: [
      "Target architecture design",
      "Gap analysis",
      "Transition architectures",
      "Transformation roadmap",
      "Dependency mapping",
      "Prioritized initiatives",
    ],
    deliverables: ["To-be architecture views", "Gap analysis", "Transition architectures", "Sequenced roadmap & initiative portfolio"],
    outcomes: [
      "A target state that business and IT both recognize",
      "Initiatives sequenced by value, dependency and risk",
      "A roadmap that can be governed and re-planned as conditions change",
    ],
    whenToEngage: "There is clear ambition but no agreed, sequenced path from today's landscape to the future one.",
    visual: "roadmap",
  },
  {
    id: "apm",
    number: "05",
    name: "Application Portfolio Rationalization",
    short: "Application Rationalization",
    lead: "Assess and optimize the application landscape.",
    description:
      "Large organizations accumulate applications faster than they retire them. We assess each application's business value and technical fit to identify what to tolerate, invest in, migrate or eliminate.",
    includes: [
      "Application inventory",
      "Business value assessment",
      "Technical fit assessment",
      "Application redundancy analysis",
      "Consolidation opportunities",
      "Modernization recommendations",
    ],
    deliverables: ["Application inventory", "Value × fit portfolio matrix", "Redundancy & overlap analysis", "Rationalization & modernization roadmap"],
    outcomes: [
      "A smaller, clearer application portfolio aligned to capabilities",
      "Reduced licensing, integration and support overhead",
      "Modernization effort directed where it creates most value",
    ],
    whenToEngage: "The portfolio has grown through projects, acquisitions or vendor-led decisions and now constrains change.",
    visual: "portfolio",
  },
  {
    id: "advisory",
    number: "06",
    name: "Technology & IT Advisory",
    short: "Technology & IT Advisory",
    lead: "Independent architectural guidance for major technology decisions.",
    description:
      "High-stakes technology decisions deserve advice that is independent of any product. We help leadership frame options, test them against the architecture and choose with confidence — from cloud models to integration strategy.",
    includes: [
      "Technology strategy",
      "Technology selection",
      "Cloud and hybrid architecture advisory",
      "Infrastructure modernization",
      "Integration strategy",
      "IT transformation advisory",
    ],
    deliverables: ["Options analysis & recommendation", "Evaluation criteria and scoring", "Hosting fitment (on-prem / hybrid / multi-cloud)", "Integration reference architecture"],
    outcomes: [
      "Decisions grounded in architecture, not vendor narratives",
      "Lower risk on large, irreversible technology commitments",
      "Clear rationale that can be defended to boards and regulators",
    ],
    whenToEngage: "A major platform choice, cloud move, core replacement or integration overhaul is on the table.",
    visual: "advisory",
  },
  {
    id: "governance",
    number: "07",
    name: "Architecture Governance & Assurance",
    short: "Governance & Assurance",
    lead: "Maintain architectural consistency and control over time.",
    description:
      "Architecture erodes one exception at a time. We establish governance and assurance mechanisms — reviews, standards, compliance checkpoints and decision records — that keep projects aligned without slowing them down.",
    includes: [
      "Architecture governance frameworks",
      "Architecture review mechanisms",
      "Compliance assessment",
      "Technology standards",
      "Design assurance",
      "Architecture decision management",
    ],
    deliverables: ["Governance framework", "Design review checklists", "Standards register", "Architecture decision record (ADR) log"],
    outcomes: [
      "Projects that converge toward the target architecture",
      "Transparent, traceable architecture decisions",
      "Evidence of control for auditors and regulators",
    ],
    whenToEngage: "Projects routinely bypass architecture, or the organization needs assurance on a critical program.",
    visual: "governance",
  },
];
