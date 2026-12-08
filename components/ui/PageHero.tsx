import type { ReactNode } from "react";
import { Container } from "./Container";

/* Light, typographic page header for inner pages. */
export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,#e8f0fd_0%,rgba(255,255,255,0)_70%)]" />
      <Container className="relative pb-16 pt-36 sm:pb-24 sm:pt-44">
        <div className="max-w-4xl">
          <p className="kicker animate-rise">{eyebrow}</p>
          <h1 className="display-xl animate-rise mt-4">{title}</h1>
          {intro && <div className="lede animate-rise-2 mt-8 max-w-2xl">{intro}</div>}
          {children && <div className="animate-rise-3">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
