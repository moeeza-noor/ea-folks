import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { FragmentedToAligned } from "./FragmentedToAligned";

const challenges = [
  { t: "Disconnected business and IT strategies", d: "Technology plans that cannot be traced to business priorities." },
  { t: "Fragmented application landscapes", d: "Systems acquired project by project, integrated point to point." },
  { t: "Duplicated capabilities and systems", d: "Several applications doing the same job for different units." },
  { t: "Data silos and inconsistent information", d: "No single, trusted view of customers, products or services." },
  { t: "Legacy technology constraints", d: "Critical platforms that are costly and risky to change." },
  { t: "Uncontrolled technology growth", d: "New tools adopted faster than standards can keep up." },
  { t: "Limited architectural governance", d: "Decisions made without review, record or rationale." },
  { t: "Transformation without a target architecture", d: "Large programs launched with no coherent destination." },
];

export function ChallengeSection() {
  return (
    <section className="relative bg-paper py-24 sm:py-32" aria-labelledby="challenge-title">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading
              index="§ 01"
              eyebrow="The enterprise architecture challenge"
              title={<span id="challenge-title">Complex enterprises need more than isolated technology decisions.</span>}
              intro="Large organizations rarely suffer from a lack of technology. They suffer from technology that has grown without a shared design — where each decision made sense locally, but the enterprise as a whole became harder to change."
            />
            <ol className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {challenges.map((c, i) => (
                <Reveal as="li" key={c.t} delay={i * 0.04} className="border-t border-line pt-4">
                  <span className="font-mono text-[0.7rem] text-amber-600">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-1 font-medium leading-snug text-ink-900">{c.t}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate">{c.d}</p>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <FragmentedToAligned />
            <p className="mt-4 text-sm leading-relaxed text-slate">
              Enterprise Architecture doesn&apos;t replace the landscape overnight. It gives every subsequent decision a shared structure to
              align to — so the enterprise converges instead of drifting apart.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
