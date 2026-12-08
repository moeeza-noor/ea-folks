import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";

/* Large, quiet index of the seven services. */
export function ServicesList() {
  return (
    <ul className="border-t border-hair">
      {services.map((s) => (
        <li key={s.id} className="border-b border-hair">
          <Link href={`/services#${s.id}`} className="group grid items-center gap-2 py-7 transition-colors sm:grid-cols-[60px_1fr_1fr_auto] sm:gap-8 sm:py-8">
            <span className="text-sm tabular-nums text-mute">{s.number}</span>
            <span className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-[1.75rem]">{s.name}</span>
            <span className="text-[0.95rem] leading-relaxed text-mute">{s.lead}</span>
            <ArrowUpRight aria-hidden className="hidden h-5 w-5 text-mute transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:block" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
