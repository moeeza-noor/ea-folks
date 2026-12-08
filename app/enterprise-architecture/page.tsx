import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DomainMap } from "@/components/architecture/DomainMap";
import { ArchitectureExplorer } from "@/components/architecture/ArchitectureExplorer";
import { StandardsStrip } from "@/components/about/StandardsStrip";
import { CtaBand } from "@/components/ui/CtaBand";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Enterprise Architecture — Domains, Viewpoints & Governance",
  description:
    "What Enterprise Architecture connects: business, data, application, technology and security architecture, framed by governance. Explore an interactive EA model and an illustrative banking scenario.",
  path: "/enterprise-architecture",
});

const notIs = [
  { not: "Drawing diagrams", is: "Making decisions traceable from strategy to systems" },
  { not: "Documenting every IT system", is: "Producing just-enough artifacts that leaders actually use" },
  { not: "Implementing a framework for its own sake", is: "Applying standards pragmatically to the organization's context" },
  { not: "An IT-only function", is: "A shared discipline between business and technology leadership" },
];

export default function EnterpriseArchitecturePage() {
  return (
    <>
      <PageHero
        eyebrow="Enterprise Architecture"
        title="Architecture is how an enterprise decides to fit together."
        intro="Enterprise Architecture creates alignment between business strategy, capabilities, processes, information, applications, technology, security and governance — so that change in one place strengthens the whole."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#explorer" variant="signal">
            Open the explorer
          </Button>
          <Button href="#scenario" variant="ghost-dark">
            See the banking scenario
          </Button>
        </div>
      </PageHero>

      <section className="bg-paper py-20 sm:py-28" aria-labelledby="what-title">
        <Container>
          <SectionHeading
            index="§ 01"
            eyebrow="What EA is — and isn't"
            title={<span id="what-title">Not more documentation. Better decisions.</span>}
            intro="Enterprise Architecture is often misunderstood as an exercise in diagrams. Its real purpose is to help leaders make consistent, informed decisions across a complex organization."
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
            {notIs.map((r, i) => (
              <Reveal as="li" key={r.not} delay={i * 0.05} className="bg-white p-6 sm:p-8">
                <p className="text-sm text-ink-400 line-through decoration-amber-400/80">{r.not}</p>
                <p className="mt-2 font-display text-xl font-semibold leading-snug text-ink-900">{r.is}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section id="domains" className="on-dark relative overflow-hidden bg-ink-900 py-20 text-white sm:py-28" aria-labelledby="domains-title">
        <div aria-hidden className="blueprint-grid absolute inset-0 opacity-70" />
        <Container className="relative">
          <SectionHeading
            tone="dark"
            index="§ 02"
            eyebrow="Architecture domains"
            title={<span id="domains-title">Six domains, one coherent enterprise.</span>}
            intro="Select a domain to see its responsibilities, typical deliverables and how it relates to the others."
          />
          <div className="mt-12">
            <DomainMap />
          </div>
        </Container>
      </section>

      <section id="explorer" className="bg-white py-20 sm:py-28" aria-labelledby="explorer-title">
        <Container>
          <SectionHeading
            index="§ 03"
            eyebrow="Interactive explorer"
            title={<span id="explorer-title">Strategy → Business → Information → Applications → Technology → Security &amp; Governance.</span>}
            intro="Architectural decisions in one domain always influence the others. Switch viewpoints, or select a component to trace its full impact across layers."
          />
          <div className="mt-12">
            <ArchitectureExplorer />
          </div>
        </Container>
      </section>

      <section id="scenario" className="bg-paper py-20 sm:py-28" aria-labelledby="scenario-title">
        <Container>
          <SectionHeading
            index="§ 04"
            eyebrow="Illustrative scenario"
            title={<span id="scenario-title">A bank wants to introduce digital onboarding.</span>}
            intro={
              <>
                Step through how a single business objective becomes capabilities, information, applications, integrations, infrastructure,
                controls and governance. <strong className="font-medium text-ink-900">This is an illustrative scenario, not a client engagement.</strong>
              </>
            }
          />
          <div className="mt-12">
            <ArchitectureExplorer defaultMode="scenario" />
          </div>
        </Container>
      </section>

      <section id="standards" className="bg-white py-20 sm:py-28" aria-labelledby="standards-title">
        <Container>
          <SectionHeading
            index="§ 05"
            eyebrow="Standards we draw on"
            title={<span id="standards-title">Global standards, applied pragmatically.</span>}
            intro="EA-Folks' services are aligned with best practices derived from established architecture frameworks and industry reference models — tailored to each organization rather than imposed wholesale."
          />
          <div className="mt-12">
            <StandardsStrip />
          </div>
          <p className="mt-4 text-xs text-ink-400">TOGAF is a registered trademark of The Open Group. Other names are the property of their respective owners.</p>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
