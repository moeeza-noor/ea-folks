import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  index?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
};

/* Section header with a blueprint-style index marker, e.g. "§ 02 — The challenge". */
export function SectionHeading({ eyebrow, index, title, intro, tone = "light", align = "left", as = "h2", className = "" }: Props) {
  const H = as;
  const dark = tone === "dark";
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p className={`eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 ${align === "center" ? "justify-center" : ""} ${dark ? "text-signal-400" : "text-brand-600"}`}>
        {index && <span className={dark ? "text-ink-400" : "text-ink-400"}>{index}</span>}
        <span aria-hidden className={`h-px w-8 ${dark ? "bg-signal-400/50" : "bg-brand-600/40"}`} />
        <span>{eyebrow}</span>
      </p>
      <H
        className={`mt-5 text-[2rem] leading-[1.08] font-semibold tracking-[-0.025em] sm:text-[2.6rem] lg:text-[3rem] ${dark ? "text-white" : "text-ink-900"}`}
      >
        {title}
      </H>
      {intro && <div className={`mt-5 text-[1.06rem] leading-relaxed sm:text-lg ${dark ? "text-ink-300" : "text-slate"}`}>{intro}</div>}
    </div>
  );
}
