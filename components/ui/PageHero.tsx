import type { ReactNode } from "react";
import { Container } from "./Container";
import { LayerMark } from "./LayerMark";

/* Typographic page header for inner pages: eyebrow, large title, one short
   line, and a small architectural line drawing on wide screens. */
export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-hair bg-white">
      <Container className="relative grid items-end gap-10 pb-16 pt-36 sm:pb-20 sm:pt-44 lg:grid-cols-[1fr_280px]">
        <div className="max-w-4xl">
          <p className="kicker animate-rise">{eyebrow}</p>
          <h1 className="display-xl animate-rise mt-6">{title}</h1>
          {intro && <div className="lede animate-rise-2 mt-7 max-w-2xl">{intro}</div>}
          {children && <div className="animate-rise-3">{children}</div>}
        </div>
        <LayerMark className="animate-rise-3 hidden h-auto w-full lg:block" />
      </Container>
    </section>
  );
}
