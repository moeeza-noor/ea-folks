/* Insights content model.
   To publish a new article: add an object to `articles` (or move this array to a
   headless CMS / MDX folder later — pages only depend on the `Article` type and
   the helper functions at the bottom of this file).

   status: "sample"    → demo content, clearly labelled on the site, excluded from
                          the sitemap and marked noindex.
   status: "published" → real article, indexed normally. */

export const categories = [
  "Enterprise Architecture",
  "Business Architecture",
  "Technology Strategy",
  "IT Transformation",
  "Architecture Governance",
  "Banking & Financial Services",
  "Telecommunications & CSPs",
] as const;

export type Category = (typeof categories)[number];

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Article = {
  slug: string;
  title: string;
  category: Category;
  date: string; // ISO date
  description: string;
  author: string;
  status: "sample" | "published";
  body: Block[];
};

export const articles: Article[] = [
  {
    slug: "capability-maps-before-system-maps",
    title: "Start with capability maps, not system maps",
    category: "Business Architecture",
    date: "2026-11-24",
    description:
      "Why a stable, technology-neutral view of what the enterprise does is the most useful first artifact in almost any architecture engagement.",
    author: "EA-Folks",
    status: "sample",
    body: [
      { type: "p", text: "When organizations begin an architecture effort, the instinct is often to inventory systems. It feels concrete: servers, applications, interfaces. Yet system maps describe how the enterprise happens to be built today — not what it needs to do." },
      { type: "h2", text: "What a capability map gives leadership" },
      { type: "p", text: "A business capability map describes what the enterprise does, independent of who does it or which system supports it. Because capabilities change far more slowly than organizational charts or technology, the map becomes a stable reference for every subsequent decision." },
      { type: "ul", items: ["A shared language between business and IT leaders", "A frame for heat-mapping performance, cost and risk", "A way to spot duplicated systems serving the same capability", "An anchor for target-state and roadmap decisions"] },
      { type: "h2", text: "Keeping it just-enough" },
      { type: "p", text: "The first version does not need to be perfect. Two or three levels of decomposition, validated with business owners, is usually enough to start making better decisions. Detail can be added where investment decisions demand it." },
      { type: "quote", text: "Map what the enterprise does before mapping what it runs." },
      { type: "p", text: "This is a sample article included to demonstrate the Insights layout. It will be replaced with published EA-Folks content." },
    ],
  },
  {
    slug: "architecture-review-boards-that-help",
    title: "Architecture review boards that help projects move faster",
    category: "Architecture Governance",
    date: "2026-11-10",
    description:
      "Governance earns its place when it reduces rework. A look at review mechanisms designed around decisions rather than documents.",
    author: "EA-Folks",
    status: "sample",
    body: [
      { type: "p", text: "Architecture review boards are often seen as a gate to get through. When they are designed well, they become the place where expensive mistakes are prevented early — and where teams get fast, authoritative answers." },
      { type: "h2", text: "Design reviews around decisions" },
      { type: "p", text: "Instead of reviewing complete design documents late in a project, effective boards review the few decisions that matter — hosting model, system of record, integration pattern, security approach — as soon as they arise." },
      { type: "ul", items: ["Tier reviews by risk and impact", "Publish principles and standards so teams can self-assess", "Record every significant decision in an ADR log", "Track exceptions and revisit them deliberately"] },
      { type: "h2", text: "Measure what governance changes" },
      { type: "p", text: "Simple indicators — decision turnaround time, exceptions granted, reuse of standard patterns — show whether governance is helping or merely adding steps." },
      { type: "p", text: "This is a sample article included to demonstrate the Insights layout. It will be replaced with published EA-Folks content." },
    ],
  },
  {
    slug: "bss-oss-rationalization-starting-points",
    title: "BSS/OSS rationalization: where to start",
    category: "Telecommunications & CSPs",
    date: "2026-10-27",
    description:
      "Telecom landscapes grow by accretion. Practical starting points for simplifying them without disrupting operations.",
    author: "EA-Folks",
    status: "sample",
    body: [
      { type: "p", text: "Most operators carry several generations of business and operational support systems. Each was justified at the time; together they slow down every product launch." },
      { type: "h2", text: "Anchor on journeys, not platforms" },
      { type: "p", text: "Rationalization is easier to prioritize when framed around end-to-end journeys such as order-to-activate or trouble-to-resolve. Mapping each journey across systems quickly reveals duplication and fragile hand-offs." },
      { type: "ul", items: ["Align capabilities and processes to an industry reference model", "Identify the system of record for customer, product and service data", "Assess each application's business value and technical fit", "Sequence consolidation around low-risk transition states"] },
      { type: "p", text: "This is a sample article included to demonstrate the Insights layout. It will be replaced with published EA-Folks content." },
    ],
  },
];

const wordsIn = (b: Block) => (b.type === "ul" ? b.items.join(" ") : b.text).split(/\s+/).length;

export function readingTime(a: Article) {
  const words = a.body.reduce((n, b) => n + wordsIn(b), 0);
  return Math.max(1, Math.round(words / 220));
}

export function getArticles() {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
