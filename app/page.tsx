import { Hero } from "@/components/hero/Hero";
import { ChallengeSection } from "@/components/architecture/ChallengeSection";
import { DomainMap } from "@/components/architecture/DomainMap";
import { ServicesList } from "@/components/services/ServicesList";
import { IndustryGrid } from "@/components/industries/IndustryGrid";
import { ApproachStrip } from "@/components/approach/ApproachJourney";
import { FounderProfile } from "@/components/about/FounderProfile";
import { PerspectiveMarquee } from "@/components/ui/PerspectiveMarquee";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";

function Head({ id, kicker, title, href, cta }: { id: string; kicker: string; title: string; href?: string; cta?: string }) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <Reveal>
        <SectionHeading id={id} kicker={kicker} title={title} />
      </Reveal>
      {href && cta && (
        <Button href={href} variant="link" className="shrink-0 self-start sm:self-auto">
          {cta}
        </Button>
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <ChallengeSection />
      <PerspectiveMarquee />

      <section id="domains" className="bg-white py-24 sm:py-32" aria-labelledby="domains-title">
        <Container>
          <Head id="domains-title" kicker="What architecture connects" title="Six domains. One coherent enterprise." href="/enterprise-architecture" cta="Explore the model" />
          <div className="mt-14">
            <DomainMap />
          </div>
        </Container>
      </section>

      <section id="services" className="border-t border-hair bg-white py-24 sm:py-32" aria-labelledby="services-title">
        <Container>
          <Head id="services-title" kicker="Services" title="Seven services, from vision to governance." href="/services" cta="All services" />
          <div className="mt-14">
            <ServicesList />
          </div>
        </Container>
      </section>

      <section id="approach" className="bg-mist py-24 sm:py-32" aria-labelledby="approach-title">
        <Container>
          <Head id="approach-title" kicker="Our approach" title="From assessment to transformation." href="/approach" cta="How we work" />
          <div className="mt-16">
            <ApproachStrip />
          </div>
        </Container>
      </section>

      <section id="industries" className="bg-white py-24 sm:py-32" aria-labelledby="industries-title">
        <Container>
          <Head id="industries-title" kicker="Industries" title="Built for complex, regulated enterprises." href="/industries" cta="All industries" />
          <div className="mt-14">
            <IndustryGrid />
          </div>
        </Container>
      </section>

      <section id="about" className="bg-white pb-24 sm:pb-32" aria-labelledby="about-title">
        <Container>
          <Head id="about-title" kicker="Leadership" title="Deep architecture expertise. Practical business sense." href="/about" cta="About EA-Folks" />
          <div className="mt-14">
            <FounderProfile />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
