import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceVisual } from "@/components/services/ServiceVisual";
import { services } from "@/data/services";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Enterprise Architecture Services",
  description:
    "EA strategy, EA practice establishment, current-state assessment, target-state architecture and roadmaps, application portfolio rationalization, technology and IT advisory, and architecture governance.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Enterprise Architecture services, from vision to governance."
        intro="Seven connected services. Organizations engage us for one, or combine several across a transformation — always with just-enough, just-in-time artifacts."
      >
        <nav aria-label="Services on this page" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-sm text-ink-200 hover:border-signal-400 hover:text-white">
                  <span className="font-mono text-[0.66rem] text-ink-400">{s.number}</span> {s.short}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="bg-paper">
        {services.map((s, i) => (
          <section key={s.id} id={s.id} className={`py-20 sm:py-24 ${i % 2 ? "bg-white" : "bg-paper"}`} aria-labelledby={`${s.id}-title`}>
            <Container>
              <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
                <div className={i % 2 ? "lg:order-2" : ""}>
                  <p className="eyebrow flex items-center gap-3 text-brand-600">
                    <span className="text-ink-400">{s.number}</span>
                    <span aria-hidden className="h-px w-8 bg-brand-600/40" />
                    Service
                  </p>
                  <h2 id={`${s.id}-title`} className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-ink-900 sm:text-[2.4rem]">
                    {s.name}
                  </h2>
                  <p className="mt-4 text-lg text-ink-800">{s.lead}</p>
                  <p className="mt-4 leading-relaxed text-slate">{s.description}</p>
                  <p className="mt-6 rounded-xl border border-line bg-white p-4 text-sm text-slate">
                    <span className="font-medium text-ink-900">When to engage: </span>
                    {s.whenToEngage}
                  </p>
                  <Link
                    href={`/contact?interest=${encodeURIComponent(
                      {
                        "ea-strategy": "Enterprise Architecture Strategy",
                        "ea-practice": "EA Practice Establishment",
                        "current-state": "Current-State Assessment",
                        "target-state": "Target-State Architecture & Roadmap",
                        apm: "Application Portfolio Rationalization",
                        advisory: "Technology & IT Advisory",
                        governance: "Architecture Governance & Assurance",
                      }[s.id] || "",
                    )}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:text-brand-600"
                  >
                    Discuss {s.short.toLowerCase().startsWith("ea") ? s.short : s.short.toLowerCase()} →
                  </Link>
                </div>
                <Reveal className={i % 2 ? "lg:order-1" : ""}>
                  <div className="on-dark overflow-hidden rounded-2xl border border-ink-800 bg-ink-900">
                    <div className="blueprint-grid p-6 sm:p-8">
                      <ServiceVisual kind={s.visual} />
                    </div>
                    <div className="grid gap-6 border-t border-white/10 p-6 sm:grid-cols-3 sm:p-8">
                      {[
                        ["Scope", s.includes],
                        ["Deliverables", s.deliverables],
                        ["Outcomes", s.outcomes],
                      ].map(([t, items]) => (
                        <div key={t as string}>
                          <h3 className="eyebrow text-signal-400">{t as string}</h3>
                          <ul className="mt-3 space-y-1.5 text-sm leading-snug text-ink-200">
                            {(items as string[]).map((x) => (
                              <li key={x}>{x}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            </Container>
          </section>
        ))}
      </div>

      <CtaBand title="Not sure which service fits?" text="Many engagements start with a short conversation about the decision you are facing. We'll help you scope the right level of architecture — no more than you need." />
    </>
  );
}
