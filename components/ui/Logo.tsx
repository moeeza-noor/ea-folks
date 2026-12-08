import Image from "next/image";
import Link from "next/link";

/* The supplied EA-Folks mark, paired with a typeset wordmark for legibility at nav size. */
export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <Link href="/" className={`inline-flex items-center gap-3 ${className}`} aria-label="EA-Folks — home">
      <Image
        src={light ? "/assets/mark-white.png" : "/assets/mark.png"}
        alt=""
        width={600}
        height={398}
        priority
        className="h-7 w-auto"
      />
      <span className={`font-display text-[1.05rem] font-semibold tracking-[0.02em] ${light ? "text-white" : "text-ink-900"}`}>
        EA<span className={light ? "text-signal-400" : "text-brand-600"}>-</span>Folks
      </span>
    </Link>
  );
}
