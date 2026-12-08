import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArchitectureStack } from "./ArchitectureStack";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white" aria-labelledby="hero-title">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[640px] bg-[radial-gradient(55%_60%_at_50%_0%,#e8f0fd_0%,rgba(255,255,255,0)_72%)]" />
      <Container className="relative pt-36 text-center sm:pt-44">
        <p className="kicker animate-rise">Enterprise Architecture consulting</p>
        <h1 id="hero-title" className="display-xl animate-rise mx-auto mt-5 max-w-5xl">
          Connecting business strategy with <span className="gradient-text">technology architecture.</span>
        </h1>
        <p className="lede animate-rise-2 mx-auto mt-8 max-w-2xl">
          EA-Folks helps large organizations design, align and govern their enterprise architecture — and turn complex landscapes into
          practical roadmaps.
        </p>
        <div className="animate-rise-3 mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/contact">Start a conversation</Button>
          <Button href="/enterprise-architecture" variant="secondary">
            Explore our expertise
          </Button>
        </div>
      </Container>

      <div className="relative mt-20 px-3 sm:mt-24 sm:px-4">
        <div className="animate-rise-3 relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-night">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_70%_at_70%_30%,rgba(26,111,224,0.28),transparent_70%)]" />
          <Container className="relative py-12 sm:py-16">
            <ArchitectureStack />
          </Container>
        </div>
      </div>

      <Container className="py-14">
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm text-mute">
          <li className="text-ink-2">Built on global standards</li>
          {["TOGAF®", "Zachman", "TM Forum", "BIAN", "OEAF"].map((s) => (
            <li key={s} className="font-display text-lg font-semibold tracking-tight text-ink/35">
              {s}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
