import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost-dark" | "ghost-light" | "signal";

const styles: Record<Variant, string> = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-[0_1px_0_rgb(255_255_255/0.15)_inset]",
  signal: "bg-white text-ink-900 hover:bg-signal-300",
  secondary: "border border-ink-900/15 bg-white text-ink-900 hover:border-brand-600 hover:text-brand-700",
  "ghost-dark": "border border-white/20 text-white hover:border-signal-400 hover:text-signal-300",
  "ghost-light": "text-brand-700 hover:text-brand-600 px-0!",
};

export function Button({
  href,
  children,
  variant = "primary",
  arrow = true,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  const external = /^(https?:|mailto:|tel:)/.test(href);
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[0.95rem] font-medium transition-colors duration-200 ${styles[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-300 ease-architect group-hover:translate-x-0.5" />}
    </>
  );
  if (external) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
