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
      <PageHero
        eyebrow="Services"
        title="From vision to governance."
        intro="Seven connected services. Engage us for one, or combine several across a transformation."
      >
        <nav aria-label="Services on this page" className="mt-10 flex flex-wrap gap-2">
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="rounded-full bg-mist px-4 py-2 text-sm text-ink-2 transition-colors hover:bg-mist-2 hover:text-ink">
              {s.short}
            </a>
          ))}
        </nav>
      </PageHero>

      {services.map((s) => (
        <section key={s.id} id={s.id} className="bg-white py-20 sm:py-28" aria-labelledby={`${s.id}-title`}>
          <Container>
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              <div>
                <p className="text-sm tabular-nums text-mute">{s.number}</p>
                <h2 id={`${s.id}-title`} className="display-md mt-2">
                  {s.name}
                </h2>
                <p className="lede mt-6">{s.description}</p>
                <dl className="mt-10 grid gap-8 sm:grid-cols-2">
                  <div>
                    <dt className="font-medium">Scope</dt>
                    <dd className="mt-3 space-y-1.5 text-mute">
                      {s.includes.map((x) => (
                        <p key={x}>{x}</p>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium">Deliverables</dt>
                    <dd className="mt-3 space-y-1.5 text-mute">
                      {s.deliverables.map((x) => (
                        <p key={x}>{x}</p>
                      ))}
                    </dd>
                  </div>
                </dl>
                <Link href={`/contact?interest=${encodeURIComponent(interest[s.id] || "")}`} className="mt-10 inline-flex text-sm font-medium text-accent hover:underline">
                  Discuss this service →
                </Link>
              </div>
              <Reveal>
                <div className="overflow-hidden rounded-[28px] bg-night p-8 sm:p-10">
                  <ServiceVisual kind={s.visual} />
                </div>
                <div className="card mt-3 p-8">
                  <p className="font-medium">Outcomes</p>
                  <ul className="mt-4 space-y-3 text-ink-2">
                    {s.outcomes.map((o) => (
                      <li key={o} className="flex gap-3">
                        <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {o}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 border-t border-hair pt-5 text-sm text-mute">
                    <span className="text-ink">When to engage — </span>
                    {s.whenToEngage}
                  </p>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>
      ))}

      <CtaBand title="Not sure which service fits?" text="Most engagements start with a short conversation about the decision you’re facing." />
    </>
  );
}
