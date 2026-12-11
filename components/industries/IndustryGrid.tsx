import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data/industries";
import { industryIcon } from "./icons";
import { Reveal } from "@/components/ui/Reveal";

/* Four focus sectors in a hairline grid (areas of expertise, not a client list). */
export function IndustryGrid() {
  return (
    <ul className="grid border-l border-t border-hair sm:grid-cols-2 lg:grid-cols-4">
      {industries.map((ind, i) => {
        const Icon = industryIcon[ind.id];
        return (
          <Reveal as="li" key={ind.id} delay={i * 0.06} className="border-b border-r border-hair">
            <Link href={`/industries#${ind.id}`} className="group flex h-full flex-col p-7 transition-colors hover:bg-mist sm:p-8">
              <Icon aria-hidden className="h-7 w-7 text-brand" strokeWidth={1.4} />
              <h3 className="mt-12 font-display text-[1.35rem] font-semibold leading-tight tracking-tight">{ind.name}</h3>
              <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-mute">{ind.tagline}</p>
              <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors group-hover:text-brand">
                Explore <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
}
