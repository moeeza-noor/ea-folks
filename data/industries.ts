export type IndustryId = "banking" | "telecom" | "csp" | "government";

export type Industry = {
  id: IndustryId;
  name: string;
  short: string;
  standard: string;
  tagline: string;
  intro: string;
  focus: string[];
  challenges: string[];
  capabilities: string[];
  outcomes: string[];
};

/* Presented as areas of expertise and service focus — not as a list of
   clients or completed projects. */
export const industries: Industry[] = [
  {
    id: "banking",
    name: "Banking & Financial Services",
    short: "Banking",
    standard: "BIAN-informed",
    tagline: "Core, digital channels, data and controls moving in one direction.",
    intro:
      "Banks run some of the most interconnected, regulated landscapes of any industry. Architecture keeps core banking, digital channels, data and controls aligned.",
    focus: [
      "Core banking ecosystem alignment",
      "Digital banking architecture",
      "Application modernization",
      "Enterprise data architecture",
      "Integration architecture",
      "Security and regulatory alignment",
    ],
    challenges: [
      "Core systems wrapped in years of point-to-point integration",
      "Digital channels launched faster than the architecture beneath them",
      "Regulatory and cyber requirements bolted on, not designed in",
    ],
    capabilities: [
      "BIAN-aligned capability and service domain mapping",
      "Core-to-digital integration and API architecture",
      "Customer and product data architecture",
    ],
    outcomes: [
      "A core that absorbs new products and channels",
      "Traceable alignment between regulation, controls and architecture",
    ],
  },
  {
    id: "telecom",
    name: "Telecommunications",
    short: "Telecom",
    standard: "TM Forum-informed",
    tagline: "BSS/OSS, network and IT aligned around new services.",
    intro:
      "Operators run vast BSS/OSS estates alongside complex networks. Architecture aligns network and IT so new services launch without multiplying complexity.",
    focus: [
      "BSS and OSS architecture",
      "Enterprise application landscapes",
      "Network and IT alignment",
      "Customer experience architecture",
      "Digital transformation",
      "Integration and data architecture",
    ],
    challenges: [
      "Layered BSS/OSS stacks with overlapping functionality",
      "Network and IT roadmaps planned in isolation",
      "Long lead times for new products and bundles",
    ],
    capabilities: [
      "TM Forum-informed capability and process alignment",
      "BSS/OSS landscape assessment and rationalization",
      "Open API and event-driven integration strategy",
    ],
    outcomes: [
      "A simpler, better-integrated BSS/OSS landscape",
      "Faster, lower-risk product launches",
    ],
  },
  {
    id: "csp",
    name: "Communications Service Providers",
    short: "CSPs",
    standard: "TM Forum-informed",
    tagline: "Order, service and customer management connected end to end.",
    intro:
      "Service providers compete on how quickly and reliably they deliver services. Architecture connects order, service and customer management end to end.",
    focus: [
      "Service delivery architecture",
      "Customer and service management",
      "Operational support systems",
      "Business support systems",
      "Enterprise integration",
      "Technology modernization",
    ],
    challenges: [
      "Order-to-activate journeys across disconnected systems",
      "Service inventory and customer data out of sync",
      "Legacy operational platforms that are costly to change",
    ],
    capabilities: [
      "End-to-end service delivery architecture",
      "Service and resource inventory alignment",
      "OSS/BSS modernization roadmaps",
    ],
    outcomes: [
      "Governed order-to-activate architecture",
      "A modernization path that protects operations",
    ],
  },
  {
    id: "government",
    name: "Government & Public Sector",
    short: "Government",
    standard: "Whole-of-government",
    tagline: "Interoperable services, shared platforms and trusted data.",
    intro:
      "Public institutions deliver services across ministries and agencies. Architecture enables interoperability, shared platforms and trusted data at national scale.",
    focus: [
      "Government enterprise architecture",
      "Digital public services",
      "Interoperability",
      "Data governance",
      "Shared platforms",
      "Enterprise-wide technology alignment",
    ],
    challenges: [
      "Departmental systems that cannot exchange information",
      "Citizen data repeated across agencies",
      "Duplicate platforms procured independently",
    ],
    capabilities: [
      "Whole-of-government reference architecture",
      "Interoperability frameworks and standards",
      "Data governance and sharing frameworks",
    ],
    outcomes: [
      "Interoperable services on shared platforms",
      "Technology investment coordinated across institutions",
    ],
  },
];
