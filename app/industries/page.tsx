import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { IndustryVisual } from "@/components/industries/IndustryVisual";
import { industryIcon } from "@/components/industries/icons";
import { industries } from "@/data/industries";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Industries — Banking, Telecom, CSPs & Government",
  description:
    "Enterprise Architecture for banking and financial services, telecommunications, communications service providers and government — core banking, BSS/OSS, service delivery and interoperability.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Architecture for regulated, interconnected enterprises."
        intro="Our focus is on sectors where landscapes are large, regulation is demanding and a single decision ripples across many systems. These are areas of expertise and service focus — not a client list."
      >
        <ul className="mt-10 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {industries.map((i) => {
            const Icon = industryIcon[i.id];
            return (
              <li key={i.id}>
                <a href={`#${i.id}`} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-sm text-ink-200 hover:border-signal-400 hover:text-white">
                  <Icon aria-hidden className="h-4 w-4 text-signal-400" strokeWidth={1.5} /> {i.short}
                </a>
              </li>
            );
          })}
        </ul>
      </PageHero>

      {industries.map((ind, idx) => {
        const Icon = industryIcon[ind.id];
        return (
          <section key={ind.id} id={ind.id} className={`py-20 sm:py-28 ${idx % 2 ? "bg-white" : "bg-paper"}`} aria-labelledby={`${ind.id}-title`}>
            <Container>
              <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
                <div>
                  <p className="eyebrow flex items-center gap-3 text-brand-600">
                    <Icon aria-hidden className="h-4 w-4" strokeWidth={1.5} />
                    <span>{ind.standard}</span>
                  </p>
                  <h2 id={`${ind.id}-title`} className="mt-4 text-3xl font-semibold tracking-tight text-ink-900 sm:text-[2.5rem]">
                    {ind.name}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-slate">{ind.intro}</p>
                  <h3 className="eyebrow mt-8 text-ink-400">Focus areas</h3>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {ind.focus.map((f) => (
                      <li key={f} className="rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink-800">
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <Reveal>
                  <div className="paper-grid rounded-2xl border border-line bg-white p-5">
                    <IndustryVisual id={ind.id} />
                    <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-ink-400">Reference sketch · illustrative</p>
                  </div>
                </Reveal>
              </div>
              <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
                {[
                  { t: "Architecture challenges", items: ind.challenges, c: "text-amber-600" },
                  { t: "Relevant EA capabilities", items: ind.capabilities, c: "text-brand-600" },
                  { t: "Potential outcomes", items: ind.outcomes, c: "text-signal-700" },
                ].map((col) => (
                  <div key={col.t} className="bg-white p-6 sm:p-7">
                    <h3 className={`eyebrow ${col.c}`}>{col.t}</h3>
                    <ul className="mt-4 space-y-2.5 text-[0.95rem] leading-snug text-ink-800">
                      {col.items.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Container>
          </section>
        );
      })}

      <CtaBand />
    </>
  );
}
