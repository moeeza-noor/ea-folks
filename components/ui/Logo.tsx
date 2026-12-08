import Image from "next/image";
import Link from "next/link";

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 ${className}`} aria-label="EA-Folks — home">
      <Image src={light ? "/assets/mark-white.png" : "/assets/mark.png"} alt="" width={600} height={398} priority className="h-6 w-auto" />
      <span className={`font-display text-[1.05rem] font-semibold tracking-[-0.01em] ${light ? "text-white" : "text-ink"}`}>EA-Folks</span>
    </Link>
  );
}
