import type { ReactNode } from "react";
import { Container } from "./Container";

/* Dark blueprint header used by inner pages, so the transparent nav reads consistently. */
export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="on-dark relative overflow-hidden bg-ink-950 text-white">
      <div aria-hidden className="blueprint-grid absolute inset-0" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_85%_20%,rgb(22_115_189/0.25),transparent_70%)]" />
      <svg aria-hidden className="absolute -right-24 top-16 hidden h-[420px] w-[620px] opacity-40 lg:block" viewBox="0 0 620 420" fill="none">
        {[0, 1, 2, 3, 4].map((i) => (
          <polygon key={i} points={`310,${40 + i * 60} 560,${110 + i * 60} 310,${180 + i * 60} 60,${110 + i * 60}`} stroke="#3d93d8" strokeOpacity={0.35 - i * 0.05} />
        ))}
        <path d="M310 110 V350" stroke="#5fe1d1" strokeOpacity="0.5" strokeDasharray="2 6" />
      </svg>
      <Container className="relative pb-16 pt-32 sm:pb-20 sm:pt-40">
        <div className="animate-rise max-w-3xl">
          <p className="eyebrow flex items-center gap-3 text-signal-400">
            <span aria-hidden className="h-px w-8 bg-signal-400/50" />
            {eyebrow}
          </p>
          <h1 className="mt-6 text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[3.3rem] lg:text-[3.8rem]">{title}</h1>
          {intro && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-300">{intro}</div>}
          {children}
        </div>
      </Container>
    </section>
  );
}
