import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArchitectureStack } from "./ArchitectureStack";
import { HeroIntro } from "./HeroIntro";

export function Hero() {
  return (
    <section className="on-dark relative overflow-hidden bg-ink-950 text-white" aria-labelledby="hero-title">
      <div aria-hidden className="blueprint-grid absolute inset-0" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_40%,rgb(22_115_189/0.22),transparent_70%),radial-gradient(ellipse_50%_40%_at_10%_90%,rgb(95_225_209/0.06),transparent_70%)]"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />

      <Container className="relative grid items-center gap-10 pb-16 pt-28 sm:pt-32 lg:grid-cols-[1fr_1.08fr] lg:gap-8 lg:pb-24 lg:pt-36">
        <HeroIntro>
          <p className="eyebrow flex items-center gap-3 text-signal-400">
            <span aria-hidden className="h-px w-8 bg-signal-400/50" />
            Enterprise Architecture Consulting · Islamabad
          </p>
          <h1 id="hero-title" className="mt-6 text-[2.3rem] font-semibold leading-[1.04] sm:leading-[1.02] tracking-[-0.035em] sm:text-[3.6rem] lg:text-[3.85rem]">
            Connecting Business Strategy with{" "}
            <span className="text-brand-300 underline decoration-signal-400/70 decoration-dashed decoration-1 underline-offset-[0.18em]">
              Technology Architecture
            </span>
            .
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-300">
            EA-Folks helps large organizations design, align and govern their enterprise architecture — turning complex business and technology
            landscapes into practical transformation roadmaps.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/enterprise-architecture" variant="signal">
              Explore Our Expertise
            </Button>
            <Button href="/contact" variant="ghost-dark">
              Start a Conversation
            </Button>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-1 gap-5 border-t border-white/10 pt-6 sm:grid-cols-2">
            <div>
              <dt className="eyebrow text-ink-400">Sectors</dt>
              <dd className="mt-2 text-sm text-ink-200">Banking · Telecom · CSPs · Government</dd>
            </div>
            <div>
              <dt className="eyebrow text-ink-400">Standards we draw on</dt>
              <dd className="mt-2 text-sm text-ink-200">TOGAF® · Zachman · TM Forum · BIAN · OEAF</dd>
            </div>
          </dl>
        </HeroIntro>

        <div className="relative mx-auto w-full max-w-[640px] lg:max-w-none">
          <ArchitectureStack />
        </div>
      </Container>
    </section>
  );
}
