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
        title="Deep architectural expertise. Practical business perspective."
        intro="EA-Folks is an Enterprise Architecture consulting firm delivering comprehensive, standards-based EA services to large organizations across banking, CSPs, telecommunications and government."
      />

      <section className="bg-paper py-20 sm:py-28" aria-labelledby="mission-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading eyebrow="Our mission" title={<span id="mission-title">Actionable architecture, not shelfware.</span>} />
              <p className="mt-6 font-display text-2xl leading-snug text-ink-900">{mission}</p>
              <p className="mt-6 leading-relaxed text-slate">
                Founded in 2025 by an industry veteran with experience at Oracle, HP and Hyundai, EA-Folks exists to bring specialist
                Enterprise Architecture practice to organizations whose scale and regulation make alignment between business and technology
                essential — in Pakistan and across the region.
              </p>
            </div>
            <div>
              <p className="eyebrow text-brand-600">Core values</p>
              <ul className="mt-5 space-y-px overflow-hidden rounded-2xl border border-line bg-line">
                {values.map((v, i) => (
                  <Reveal as="li" key={v.title} delay={i * 0.05} className="bg-white p-5">
                    <p className="font-display text-lg font-semibold text-ink-900">{v.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate">{v.text}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="on-dark relative bg-ink-900 py-20 text-white sm:py-28" aria-labelledby="why-title">
        <div aria-hidden className="blueprint-grid absolute inset-0 opacity-60" />
        <Container className="relative">
          <SectionHeading tone="dark" eyebrow="Why EA-Folks" title={<span id="why-title">Specialists in the work that connects strategy and systems.</span>} />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {whyEaFolks.map((w, i) => (
              <li key={w.title} className="bg-ink-900 p-6">
                <span className="font-mono text-sm text-signal-400">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 font-display text-lg font-semibold leading-snug">{w.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{w.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="founder" className="bg-paper-2 py-20 sm:py-28" aria-labelledby="founder-title">
        <Container>
          <SectionHeading eyebrow="Founder" title={<span id="founder-title">Assad Saeed — Founder &amp; Chief Enterprise Architect</span>} />
          <div className="mt-12">
            <FounderProfile detailed />
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-28" aria-labelledby="std-title">
        <Container>
          <SectionHeading
            eyebrow="Methodologies"
            title={<span id="std-title">Grounded in global EA standards.</span>}
            intro="Our services align with best practices derived from TOGAF, Zachman, TM Forum, BIAN and the Oracle Enterprise Architecture Framework (OEAF)."
          />
          <div className="mt-12">
            <StandardsStrip />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
