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
        title="For regulated, interconnected enterprises."
        intro="Sectors where one decision ripples across many systems. Areas of expertise, not a client list."
      />

      {industries.map((ind) => {
        const Icon = industryIcon[ind.id];
        return (
          <section key={ind.id} id={ind.id} className="scroll-mt-16 border-b border-hair bg-white py-20 last:border-b-0 sm:py-28" aria-labelledby={`${ind.id}-title`}>
            <Container>
              <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                <div>
                  <Icon aria-hidden className="h-7 w-7 text-brand" strokeWidth={1.4} />
                  <h2 id={`${ind.id}-title`} className="display-md mt-6">
                    {ind.name}
                  </h2>
                  <p className="lede mt-6">{ind.intro}</p>
                </div>
                <Reveal>
                  <div className="rounded-2xl border border-hair p-6 sm:p-10">
                    <IndustryVisual id={ind.id} />
                  </div>
                </Reveal>
              </div>
              <dl className="mt-14 grid border-t border-hair md:grid-cols-3">
                {[
                  ["Challenges", ind.challenges],
                  ["How architecture helps", ind.capabilities],
                  ["Potential outcomes", ind.outcomes],
                ].map(([t, items], i) => (
                  <div key={t as string} className={`py-8 md:pr-8 ${i > 0 ? "border-t border-hair md:border-l md:border-t-0 md:pl-8" : ""}`}>
                    <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink">{t as string}</dt>
                    <dd className="mt-4 space-y-2.5 leading-relaxed text-ink-2">
                      {(items as string[]).map((x) => (
                        <p key={x}>{x}</p>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </Container>
          </section>
        );
      })}

      <CtaBand />
    </>
  );
}
