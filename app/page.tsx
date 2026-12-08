import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/hero/Hero";
import { ChallengeSection } from "@/components/architecture/ChallengeSection";
import { DomainMap } from "@/components/architecture/DomainMap";
import { ArchitectureExplorer } from "@/components/architecture/ArchitectureExplorer";
import { ServicesShowcase } from "@/components/services/ServicesShowcase";
import { IndustriesShowcase } from "@/components/industries/IndustriesShowcase";
import { ApproachStrip } from "@/components/approach/ApproachJourney";
import { FounderProfile } from "@/components/about/FounderProfile";
import { InsightCard } from "@/components/insights/InsightCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { getArticles } from "@/data/insights";
import { mission, values } from "@/data/company";

export default function HomePage() {
  const articles = getArticles().slice(0, 3);
  return (
    <>
      <Hero />

      <ChallengeSection />

      {/* § 02 — Domains */}
      <section id="domains" className="on-dark relative overflow-hidden bg-ink-900 py-24 text-white sm:py-32" aria-labelledby="domains-title">
        <div aria-hidden className="blueprint-grid absolute inset-0 opacity-70" />
        <Container className="relative">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              tone="dark"
              index="§ 02"
              eyebrow="What enterprise architecture connects"
              title={<span id="domains-title">One enterprise. Multiple domains. A unified architecture.</span>}
              intro="Each architecture domain answers a different question. Their value comes from answering them together — select a domain to see what it owns, what it produces and how it depends on the others."
            />
          </div>
          <div className="mt-14">
            <DomainMap />
          </div>
        </Container>
      </section>

      {/* § 03 — Explorer */}
      <section id="explorer" className="bg-white py-24 sm:py-32" aria-labelledby="explorer-title">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <SectionHeading
              index="§ 03"
              eyebrow="Enterprise architecture explorer"
              title={<span id="explorer-title">From strategy to systems — traceable at every layer.</span>}
            />
            <p className="text-[1.05rem] leading-relaxed text-slate lg:pb-2">
              One model, read from different perspectives. Switch viewpoints to see what each stakeholder cares about, select a component to
              trace its impact, or follow an illustrative banking scenario from objective to governance.
            </p>
          </div>
          <div className="mt-12">
            <ArchitectureExplorer />
          </div>
        </Container>
      </section>

      {/* § 04 — Services */}
      <section id="services" className="on-dark relative bg-ink-950 py-24 text-white sm:py-32" aria-labelledby="services-title">
        <div aria-hidden className="blueprint-grid absolute inset-0 opacity-50" />
        <Container className="relative">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              tone="dark"
              index="§ 04"
              eyebrow="What EA-Folks delivers"
              title={<span id="services-title">Seven services. One aim: an enterprise that changes coherently.</span>}
            />
            <Button href="/services" variant="ghost-dark" className="self-start lg:self-auto">
              All services
            </Button>
          </div>
          <div className="mt-14">
            <ServicesShowcase />
          </div>
        </Container>
      </section>

      {/* § 05 — Industries */}
      <section id="industries" className="bg-paper py-24 sm:py-32" aria-labelledby="industries-title">
        <Container>
          <SectionHeading
            index="§ 05"
            eyebrow="Industry focus"
            title={<span id="industries-title">Built for complex, regulated enterprises.</span>}
            intro="Banks, operators, service providers and public institutions share a common trait: large, interdependent landscapes where an isolated decision is never truly isolated."
          />
          <div className="mt-12">
            <IndustriesShowcase />
          </div>
        </Container>
      </section>

      {/* § 06 — Approach */}
      <section id="approach" className="bg-white py-24 sm:py-32" aria-labelledby="approach-title">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index="§ 06"
              eyebrow="Our approach"
              title={<span id="approach-title">From assessment to transformation — and beyond.</span>}
              intro="A connected journey, tailored to each organization. Some engagements need every stage; others need one, done well."
            />
            <Button href="/approach" variant="secondary" className="self-start lg:self-auto">
              Explore the approach
            </Button>
          </div>
          <div className="mt-16">
            <ApproachStrip />
          </div>
        </Container>
      </section>

      {/* § 07 — About */}
      <section id="about" className="bg-paper-2 py-24 sm:py-32" aria-labelledby="about-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <SectionHeading
              index="§ 07"
              eyebrow="About EA-Folks"
              title={<span id="about-title">Deep architectural expertise. Practical business perspective.</span>}
              intro="EA-Folks is a specialist Enterprise Architecture firm, founded in Islamabad in 2025, focused on large and complex organizations across banking, telecommunications, communications service providers and government."
            />
            <div className="lg:pt-10">
              <p className="eyebrow text-brand-600">Our mission</p>
              <p className="mt-3 font-display text-xl leading-snug text-ink-900 sm:text-2xl">{mission}</p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {values.map((v, i) => (
                  <Reveal as="li" key={v.title} delay={i * 0.05} className="border-t border-ink-900/15 pt-3">
                    <p className="font-medium text-ink-900">{v.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate">{v.text}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-20">
            <FounderProfile />
          </div>
          <div className="mt-10">
            <Link href="/about" className="inline-flex items-center gap-2 font-medium text-brand-700 hover:text-brand-600">
              More about EA-Folks <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* § 08 — Insights */}
      <section id="insights" className="bg-white py-24 sm:py-32" aria-labelledby="insights-title">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading index="§ 08" eyebrow="Insights" title={<span id="insights-title">Perspectives on architecture and transformation.</span>} />
            <Button href="/insights" variant="secondary" className="self-start lg:self-auto">
              All insights
            </Button>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {articles.map((a, i) => (
              <Reveal as="li" key={a.slug} delay={i * 0.06}>
                <InsightCard article={a} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
