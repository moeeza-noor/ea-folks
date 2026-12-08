import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { ApproachJourney } from "@/components/approach/ApproachJourney";
import { engagementPrinciples } from "@/data/approach";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Our Approach — Discover, Assess, Architect, Transform, Govern",
  description: "EA-Folks' tailored Enterprise Architecture approach: discover, assess, architect, transform and govern — with just-enough, just-in-time artifacts.",
  path: "/approach",
});

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our approach"
        title="From assessment to transformation."
        intro="A connected journey from understanding the enterprise to governing how it evolves — tailored to each organization, never a fixed recipe."
      />
      <section className="bg-white pb-24 sm:pb-36" aria-label="Stages">
        <Container>
          <ApproachJourney />
        </Container>
      </section>
      <section className="bg-white py-24 sm:py-36" aria-labelledby="principles-title">
        <Container>
          <SectionHeading id="principles-title" kicker="How we engage" title="Principles behind every engagement." />
          <ul className="mt-14 grid gap-3 md:grid-cols-3">
            {engagementPrinciples.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.06} className="card p-8 sm:p-10">
                <h3 className="font-display text-2xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-ink-2">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
