import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceIndex } from "@/components/services/ServiceIndex";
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

const interest: Record<string, string> = {
  "ea-strategy": "Enterprise Architecture Strategy",
  "ea-practice": "EA Practice Establishment",
  "current-state": "Current-State Assessment",
  "target-state": "Target-State Architecture & Roadmap",
  apm: "Application Portfolio Rationalization",
  advisory: "Technology & IT Advisory",
  governance: "Architecture Governance & Assurance",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="From vision to governance." intro="Seven connected services. Engage one, or combine several across a transformation." />

      <div className="bg-white">
        <Container className="lg:grid lg:grid-cols-[220px_1fr] lg:gap-16">
          <ServiceIndex />
          <div>
            {services.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-24 border-b border-hair py-16 last:border-b-0 sm:py-20" aria-labelledby={`${s.id}-title`}>
                <div className="grid gap-10 xl:grid-cols-[1fr_300px] xl:gap-14">
                  <div>
                    <p className="text-sm tabular-nums text-brand">{s.number}</p>
                    <h2 id={`${s.id}-title`} className="display-md mt-3">
                      {s.name}
                    </h2>
                    <p className="lede mt-5 max-w-2xl">{s.description}</p>
                  </div>
                  <Reveal>
                    <div className="overflow-hidden rounded-2xl bg-night p-6">
                      <ServiceVisual kind={s.visual} />
                    </div>
                  </Reveal>
                </div>
                <dl className="mt-10 grid border-t border-hair sm:grid-cols-3">
                  {(
                    [
                      ["Scope", s.includes],
                      ["Deliverables", s.deliverables],
                      ["Outcomes", s.outcomes],
                    ] as const
                  ).map(([t, items], i) => (
                    <div key={t} className={`py-6 sm:pr-6 ${i > 0 ? "border-t border-hair sm:border-l sm:border-t-0 sm:pl-6" : ""}`}>
                      <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink">{t}</dt>
                      <dd className="mt-4 space-y-2 text-[0.95rem] leading-relaxed text-ink-2">
                        {items.map((x) => (
                          <p key={x}>{x}</p>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-col gap-4 rounded-xl bg-mist p-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[0.95rem] text-ink-2">
                    <span className="font-medium text-ink">When to engage: </span>
                    {s.whenToEngage}
                  </p>
                  <Link
                    href={`/contact?interest=${encodeURIComponent(interest[s.id] || "")}`}
                    className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand"
                  >
                    Discuss this service <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </section>
            ))}
          </div>
        </Container>
      </div>

      <CtaBand title="Not sure which service fits?" text="Most engagements start with a short conversation about the decision you’re facing." />
    </>
  );
}
