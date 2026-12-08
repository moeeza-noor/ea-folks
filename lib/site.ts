export const site = {
  name: "EA-Folks",
  legalName: "EA-Folks",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://ea-folks.com").replace(/\/$/, ""),
  domain: "ea-folks.com",
  tagline: "Aligning Business Vision with Enterprise Technology.",
  description:
    "EA-Folks is a specialist Enterprise Architecture consulting and advisory firm in Islamabad, Pakistan, delivering practical, standards-based EA services to banks, telecommunications operators, communications service providers and government organizations.",
  founded: "2025",
  email: "assad.saeed@ea-folks.com",
  phoneDisplay: "+92 321 5173534",
  phoneHref: "tel:+923215173534",
  location: { city: "Islamabad", country: "Pakistan", countryCode: "PK" },
  founder: {
    name: "Assad Saeed",
    title: "Founder & Chief Enterprise Architect",
    // Taken from the supplied LinkedIn profile export. Please confirm (see README).
    linkedin: "https://www.linkedin.com/in/assad-saeed-77a40122",
    portrait: "/assets/assad-saeed.jpg",
  },
} as const;

export type NavChild = { label: string; href: string; description: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Enterprise Architecture",
    href: "/enterprise-architecture",
    children: [
      { label: "Architecture domains", href: "/enterprise-architecture#domains", description: "Business, data, application, technology, security and governance — as one system." },
      { label: "Architecture explorer", href: "/enterprise-architecture#explorer", description: "Explore five architectural viewpoints and how decisions ripple across them." },
      { label: "Illustrative scenario", href: "/enterprise-architecture#scenario", description: "How a bank's digital onboarding objective becomes architecture." },
      { label: "Standards we draw on", href: "/enterprise-architecture#standards", description: "TOGAF, Zachman, TM Forum, BIAN and OEAF — applied pragmatically." },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "EA Strategy", href: "/services#ea-strategy", description: "Vision, principles, target state and EA roadmap." },
      { label: "EA Practice Establishment", href: "/services#ea-practice", description: "Operating model, governance and architecture boards." },
      { label: "Current-State Assessment", href: "/services#current-state", description: "Landscapes, capabilities, gaps and technical debt." },
      { label: "Target State & Roadmap", href: "/services#target-state", description: "Gap analysis, transition architectures, initiatives." },
      { label: "Application Rationalization", href: "/services#apm", description: "Portfolio value, fit, redundancy and modernization." },
      { label: "Technology & IT Advisory", href: "/services#advisory", description: "Independent guidance for major technology decisions." },
      { label: "Governance & Assurance", href: "/services#governance", description: "Reviews, standards, compliance and decision records." },
    ],
  },
  { label: "Industries", href: "/industries" },
  { label: "Our Approach", href: "/approach" },
  { label: "About Us", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];
