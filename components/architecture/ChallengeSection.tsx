import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { FragmentedToAligned } from "./FragmentedToAligned";

const challenges = [
  { t: "Strategy and IT drift apart", d: "Technology plans that can't be traced to business priorities." },
  { t: "Landscapes fragment", d: "Duplicated systems, point-to-point integrations and data silos." },
  { t: "Legacy holds change back", d: "Critical platforms that are costly and risky to touch." },
  { t: "Transformation lacks a destination", d: "Large programs launched without a target architecture." },
];

export function ChallengeSection() {
  return (
    <section className="bg-white py-24 sm:py-36" aria-labelledby="challenge-title">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="kicker">The challenge</p>
            <h2 id="challenge-title" className="display-lg mt-3">
              Enterprises don’t lack technology. They lack <span className="gradient-text">alignment.</span>
            </h2>
            <p className="lede mt-6">
              Each decision made sense locally. Together, they made the enterprise harder to change. Enterprise Architecture gives every
              decision a shared structure to align to.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <FragmentedToAligned />
          </Reveal>
        </div>

        <ul className="mt-20 grid gap-10 border-t border-hair pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {challenges.map((c, i) => (
            <Reveal as="li" key={c.t} delay={i * 0.06}>
              <p className="font-display text-lg font-semibold tracking-tight">{c.t}</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-mute">{c.d}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
