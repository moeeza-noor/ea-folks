import { Hero } from "@/components/hero/Hero";
import { ChallengeSection } from "@/components/architecture/ChallengeSection";
import { DomainMap } from "@/components/architecture/DomainMap";
import { ArchitectureExplorer } from "@/components/architecture/ArchitectureExplorer";
import { ServicesList } from "@/components/services/ServicesList";
import { IndustryGrid } from "@/components/industries/IndustryGrid";
import { ApproachStrip } from "@/components/approach/ApproachJourney";
import { FounderProfile } from "@/components/about/FounderProfile";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ChallengeSection />

      <section id="domains" className="bg-white py-24 sm:py-36" aria-labelledby="domains-title">
        <Container>
          <Reveal>
            <SectionHeading
              id="domains-title"
              kicker="What architecture connects"
              title="One enterprise. Six domains. A single design."
              intro="Each domain answers a different question. The value comes from answering them together."
            />
          </Reveal>
          <div className="mt-16">
            <DomainMap />
          </div>
        </Container>
      </section>

      <section id="explorer" className="bg-white py-24 sm:py-36" aria-labelledby="explorer-title">
        <Container>
          <Reveal>
            <SectionHeading
              id="explorer-title"
              align="center"
              kicker="Architecture explorer"
              title="From strategy to systems, traceable at every layer."
              intro="Switch viewpoints, trace any component, or follow an example from objective to governance."
            />
          </Reveal>
          <div className="mt-16">
            <ArchitectureExplorer />
          </div>
        </Container>
      </section>

      <section id="services" className="bg-white py-24 sm:py-36" aria-labelledby="services-title">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <SectionHeading id="services-title" kicker="Services" title="What we deliver." />
            </Reveal>
            <Button href="/services" variant="link">
              All services
            </Button>
          </div>
          <div className="mt-14">
            <ServicesList />
          </div>
        </Container>
      </section>

      <section id="industries" className="bg-white py-24 sm:py-36" aria-labelledby="industries-title">
        <Container>
          <Reveal>
            <SectionHeading id="industries-title" kicker="Industries" title="Built for complex, regulated enterprises." />
          </Reveal>
          <div className="mt-14">
            <IndustryGrid />
          </div>
        </Container>
      </section>

      <section id="approach" className="bg-white py-24 sm:py-36" aria-labelledby="approach-title">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <SectionHeading
                id="approach-title"
                kicker="Our approach"
                title="From assessment to transformation."
                intro="A connected journey, tailored to each organization — some engagements need every stage, others need one, done well."
              />
            </Reveal>
            <Button href="/approach" variant="link">
              How we work
            </Button>
          </div>
          <div className="mt-20">
            <ApproachStrip />
          </div>
        </Container>
      </section>

      <section id="about" className="bg-white py-24 sm:py-36" aria-labelledby="about-title">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <SectionHeading
                id="about-title"
                kicker="About EA-Folks"
                title="Deep architectural expertise. Practical business perspective."
              />
            </Reveal>
            <Button href="/about" variant="link">
              About us
            </Button>
          </div>
          <div className="mt-14">
            <FounderProfile />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
