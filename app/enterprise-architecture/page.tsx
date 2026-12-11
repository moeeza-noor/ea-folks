import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DomainMap } from "@/components/architecture/DomainMap";
import { ArchitectureExplorer } from "@/components/architecture/ArchitectureExplorer";
import { StandardsStrip } from "@/components/about/StandardsStrip";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Enterprise Architecture — Domains, Viewpoints & Governance",
  description:
    "What Enterprise Architecture connects: business, data, application, technology and security architecture, framed by governance. Explore an interactive EA model.",
  path: "/enterprise-architecture",
});

const notIs = [
  { not: "Drawing diagrams", is: "Making decisions traceable from strategy to systems." },
  { not: "Documenting every system", is: "Just-enough artifacts that leaders actually use." },
  { not: "A framework for its own sake", is: "Standards applied pragmatically, in context." },
  { not: "An IT-only function", is: "A discipline shared by business and technology." },
];

export default function EnterpriseArchitecturePage() {
  return (
    <>
      <PageHero
        eyebrow="Enterprise Architecture"
        title="How an enterprise decides to fit together."
        intro="Enterprise Architecture aligns strategy, information, systems and governance, so change in one place strengthens the whole."
      />

      <section className="bg-white py-20 sm:py-28" aria-label="What EA is">
        <Container>
          <ul className="grid border-l border-t border-hair sm:grid-cols-2">
            {notIs.map((r, i) => (
              <Reveal as="li" key={r.not} delay={i * 0.05} className="border-b border-r border-hair p-8 sm:p-10">
                <p className="text-mute line-through decoration-mute/40">{r.not}</p>
                <p className="mt-3 font-display text-[1.4rem] font-semibold leading-snug tracking-tight sm:text-2xl">{r.is}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section id="domains" className="border-t border-hair bg-white py-24 sm:py-32" aria-labelledby="domains-title">
        <Container>
          <SectionHeading id="domains-title" kicker="Architecture domains" title="Six domains, one coherent enterprise." />
          <div className="mt-16">
            <DomainMap />
          </div>
        </Container>
      </section>

      <section id="explorer" className="border-t border-hair bg-white py-24 sm:py-32" aria-labelledby="explorer-title">
        <Container>
          <SectionHeading
            id="explorer-title"
            kicker="Interactive explorer"
            title="Every decision ripples across layers."
            intro="Switch viewpoints, or select a component to trace its full impact."
          />
          <div className="mt-16">
            <ArchitectureExplorer />
          </div>
        </Container>
      </section>

      <section id="standards" className="border-t border-hair bg-white py-24 sm:py-32" aria-labelledby="standards-title">
        <Container>
          <SectionHeading id="standards-title" kicker="Standards" title="Global frameworks, applied pragmatically." />
          <div className="mt-14">
            <StandardsStrip />
          </div>
          <p className="mt-6 text-xs text-mute">TOGAF is a registered trademark of The Open Group. Other names belong to their respective owners.</p>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
