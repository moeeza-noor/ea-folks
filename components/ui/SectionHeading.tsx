import type { ReactNode } from "react";

type Props = {
  kicker?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  size?: "lg" | "md";
  id?: string;
  className?: string;
};

export function SectionHeading({ kicker, title, intro, tone = "light", align = "left", size = "lg", id, className = "" }: Props) {
  const dark = tone === "dark";
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {kicker && <p className={`kicker ${dark ? "text-sky!" : ""}`}>{kicker}</p>}
      <h2 id={id} className={`${size === "lg" ? "display-lg" : "display-md"} mt-3 ${dark ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {intro && <div className={`mt-6 ${dark ? "text-lg leading-relaxed text-white/60 sm:text-xl" : "lede"}`}>{intro}</div>}
    </div>
  );
}
