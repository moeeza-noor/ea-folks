import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArchitectureStack } from "./ArchitectureStack";
import { SloganCarousel } from "./SloganCarousel";

/* Dark, full-bleed hero on a faint architectural grid.
   Left: what EA-Folks is (h1), a rotating slogan, one supporting line and the CTAs.
   Right: the layered architecture stack, tracing objectives down to controls. */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-night text-white" aria-labelledby="hero-title">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(80%_70%_at_70%_40%,black,transparent)]" />
      <div aria-hidden className="absolute -right-40 top-0 h-[720px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgba(26,111,224,0.22),transparent)]" />

      <Container className="relative grid items-center gap-14 pb-20 pt-32 sm:pt-40 lg:min-h-[min(100svh,920px)] lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:pb-24">
        <div className="animate-rise">
          <h1 id="hero-title" className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-white/55">
            <span aria-hidden className="block h-px w-6 bg-white/40" />
            Enterprise Architecture &amp; IT Transformation Consulting
          </h1>
          <div className="mt-10">
            <SloganCarousel />
          </div>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/65">
            EA-Folks helps banks, telecom operators and government align strategy, systems and governance — and turn complex landscapes into roadmaps leaders can act on.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/contact" variant="light">
              Request a consultation
            </Button>
            <Button href="/services" variant="ghost-dark">
              Explore services
            </Button>
          </div>
        </div>

        <div className="animate-rise-3 relative mx-auto w-full max-w-[560px] pt-8 lg:max-w-none">
          <ArchitectureStack compact />
        </div>
      </Container>

      <div className="relative border-t border-white/10">
        <Container className="flex flex-wrap items-center gap-x-10 gap-y-3 py-6 text-sm">
          <p className="text-white/45">Grounded in global standards</p>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-2">
            {["TOGAF®", "Zachman", "TM Forum", "BIAN", "OEAF"].map((s) => (
              <li key={s} className="font-display text-base font-semibold tracking-tight text-white/70">
                {s}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
