export type IndustryId = "banking" | "telecom" | "csp" | "government";

export type Industry = {
  id: IndustryId;
  name: string;
  short: string;
  standard: string;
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
    intro:
      "Banks operate some of the most interconnected and regulated landscapes of any industry. Architecture keeps core banking, digital channels, data and controls moving in the same direction.",
    focus: [
      "Core banking ecosystem alignment",
      "Digital banking architecture",
      "Application modernization",
      "Enterprise data architecture",
      "Integration architecture",
      "Security and regulatory alignment",
    ],
    challenges: [
      "Core systems surrounded by years of point-to-point integration",
      "Digital channels launched faster than the architecture beneath them",
      "Customer data duplicated across products and channels",
      "Regulatory and cyber requirements that must be designed in, not bolted on",
    ],
    capabilities: [
      "BIAN-aligned capability and service domain mapping",
      "Core-to-digital integration and API architecture",
      "Customer and product data architecture",
      "Zero-trust and identity architecture for regulated environments",
    ],
    outcomes: [
      "A core banking ecosystem that can absorb new products and channels",
      "Fewer redundant applications and integrations",
      "Traceable alignment between regulation, controls and architecture",
    ],
  },
  {
    id: "telecom",
    name: "Telecommunications",
    short: "Telecom",
    standard: "TM Forum-informed",
    intro:
      "Operators run vast BSS/OSS estates alongside complex networks. Architecture aligns network and IT so new services reach customers without multiplying complexity.",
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
      "Fragmented customer view across billing, CRM and care",
      "Long lead times for new products and bundles",
    ],
    capabilities: [
      "TM Forum-informed capability and process alignment",
      "BSS/OSS landscape assessment and rationalization",
      "Customer experience and journey architecture",
      "Open API and event-driven integration strategy",
    ],
    outcomes: [
      "A simpler, better-integrated BSS/OSS landscape",
      "Shared planning between network and IT",
      "Faster, lower-risk product and service launches",
    ],
  },
  {
    id: "csp",
    name: "Communications Service Providers",
    short: "CSPs",
    standard: "TM Forum-informed",
    intro:
      "Communications service providers compete on how quickly and reliably they deliver and manage services. Architecture connects order, service and customer management end to end.",
    focus: [
      "Service delivery architecture",
      "Customer and service management",
      "Operational support systems",
      "Business support systems",
      "Enterprise integration",
      "Technology modernization",
    ],
    challenges: [
      "Order-to-activate journeys that cross many disconnected systems",
      "Service inventory and customer data out of sync",
      "Legacy operational platforms that are costly to change",
      "Partner and wholesale integrations built one at a time",
    ],
    capabilities: [
      "End-to-end service delivery architecture",
      "Service and resource inventory alignment",
      "OSS/BSS modernization roadmaps",
      "Enterprise and partner integration architecture",
    ],
    outcomes: [
      "Clear, governed order-to-activate architecture",
      "Consistent service and customer information",
      "A modernization path that protects operations",
    ],
  },
  {
    id: "government",
    name: "Government & Public Sector",
    short: "Government",
    standard: "Whole-of-government",
    intro:
      "Public institutions must deliver digital services across ministries, departments and agencies. Architecture enables interoperability, shared platforms and trusted data at national scale.",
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
      "Long-lived programs that outlast their original design",
    ],
    capabilities: [
      "Whole-of-government reference architecture",
      "Interoperability frameworks and standards",
      "Shared platform and service catalog design",
      "Data governance and sharing frameworks",
    ],
    outcomes: [
      "Interoperable services built on shared platforms",
      "Clear data ownership and trusted information exchange",
      "Technology investment coordinated across institutions",
    ],
  },
];
