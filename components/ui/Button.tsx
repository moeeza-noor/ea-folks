import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "light" | "ghost-dark" | "link";

const styles: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-ink/85 px-6 py-3.5",
  secondary: "bg-mist text-ink hover:bg-mist-2 px-6 py-3.5",
  light: "bg-white text-ink hover:bg-white/85 px-6 py-3.5",
  "ghost-dark": "bg-white/10 text-white hover:bg-white/15 px-6 py-3.5",
  link: "text-accent hover:underline underline-offset-4",
};

export function Button({ href, children, variant = "primary", className = "" }: { href: string; children: ReactNode; variant?: Variant; className?: string }) {
  const external = /^(https?:|mailto:|tel:)/.test(href);
  const cls = `group inline-flex items-center justify-center gap-2 rounded-lg text-[0.95rem] font-medium transition-[background-color,color,transform] duration-200 active:scale-[0.98] ${styles[variant]} ${className}`;
  const Icon = variant === "link" ? ChevronRight : ArrowRight;
  const inner = (
    <>
      {children}
      <Icon aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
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
