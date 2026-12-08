import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { ApproachJourney } from "@/components/approach/ApproachJourney";
import { engagementPrinciples, stages } from "@/data/approach";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Our Approach — Discover, Assess, Architect, Transform, Govern",
  description:
    "EA-Folks' tailored Enterprise Architecture approach: discover, assess, architect, transform and govern — with just-enough, just-in-time artifacts.",
  path: "/approach",
});

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our approach"
        title="From assessment to transformation."
        intro="A connected journey from understanding the enterprise to governing its evolution. The approach is tailored to each organization's needs — not a fixed methodology every engagement must follow."
      >
        <ol className="mt-10 flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.14em]">
          {stages.map((s, i) => (
            <li key={s.id} className="flex items-center gap-2">
              <a href={`#${s.id}`} className="rounded-full border border-white/15 px-3 py-1.5 text-ink-200 hover:border-signal-400 hover:text-white">
                {s.number} {s.name}
              </a>
              {i < stages.length - 1 && <span aria-hidden className="text-ink-600">→</span>}
            </li>
          ))}
        </ol>
      </PageHero>

      <section className="bg-paper py-20 sm:py-28" aria-labelledby="journey-title">
        <Container>
          <div className="mx-auto max-w-[1000px]">
          <SectionHeading
            eyebrow="The journey"
            title={<span id="journey-title">Five stages, each with clear inputs, activities, outputs and value.</span>}
          />
          <div className="mt-14">
            <ApproachJourney />
          </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-28" aria-labelledby="principles-title">
        <Container>
          <SectionHeading eyebrow="How we engage" title={<span id="principles-title">Principles behind every engagement.</span>} />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {engagementPrinciples.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.06} className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
                <span className="font-mono text-xs text-brand-600">P{i + 1}</span>
                <h3 className="mt-3 text-xl font-semibold text-ink-900">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
