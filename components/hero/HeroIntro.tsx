import type { ReactNode } from "react";

/* CSS-only entrance so the headline paints before JavaScript hydrates (better LCP). */
export function HeroIntro({ children }: { children: ReactNode }) {
  return <div className="animate-rise">{children}</div>;
}
