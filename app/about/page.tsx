import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { FounderProfile } from "@/components/about/FounderProfile";
import { StandardsStrip } from "@/components/about/StandardsStrip";
import { mission, values, whyEaFolks } from "@/data/company";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "About EA-Folks — Specialist Enterprise Architecture Firm",
  description:
    "EA-Folks is a specialist Enterprise Architecture consulting firm in Islamabad, founded by Assad Saeed — formerly Enterprise Architect at Oracle, with experience at HP, Bank Alfalah and Hyundai Information Technology.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About EA-Folks"
        title="Deep expertise. Practical perspective."
        intro="A specialist Enterprise Architecture firm, founded in Islamabad in 2025, serving banks, telecom operators, service providers and government."
      />

      <section className="bg-white pb-24 sm:pb-36" aria-labelledby="mission-title">
        <Container>
          <div className="card p-10 sm:p-16">
            <p id="mission-title" className="kicker">
              Our mission
            </p>
            <p className="mt-6 max-w-4xl font-display text-[1.9rem] font-medium leading-[1.2] tracking-tight sm:text-[2.6rem]">{mission}</p>
          </div>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.05} className="card p-8">
                <p className="font-display text-xl font-semibold tracking-tight">{v.title}</p>
                <p className="mt-3 leading-relaxed text-mute">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section id="founder" className="bg-white py-24 sm:py-36" aria-labelledby="founder-title">
        <Container>
          <SectionHeading id="founder-title" kicker="Founder" title="Assad Saeed" intro="Founder & Chief Enterprise Architect" />
          <div className="mt-14">
            <FounderProfile detailed />
          </div>
        </Container>
      </section>

      <section className="bg-white py-24 sm:py-36" aria-labelledby="why-title">
        <Container>
          <SectionHeading id="why-title" kicker="Why EA-Folks" title="Specialists in the work between strategy and systems." />
          <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {whyEaFolks.map((w) => (
              <li key={w.title} className="border-t border-hair pt-6">
                <p className="font-display text-xl font-semibold leading-snug tracking-tight">{w.title}</p>
                <p className="mt-3 leading-relaxed text-mute">{w.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-white py-24 sm:py-36" aria-labelledby="std-title">
        <Container>
          <SectionHeading id="std-title" kicker="Methodologies" title="Grounded in global standards." />
          <div className="mt-14">
            <StandardsStrip />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
