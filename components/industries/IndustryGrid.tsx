import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data/industries";
import { industryIcon } from "./icons";
import { Reveal } from "@/components/ui/Reveal";

/* Bento grid of the four focus sectors (areas of expertise, not a client list). */
export function IndustryGrid() {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {industries.map((ind, i) => {
        const Icon = industryIcon[ind.id];
        return (
          <Reveal as="li" key={ind.id} delay={i * 0.06}>
            <Link href={`/industries#${ind.id}`} className="card group flex h-full flex-col p-8 transition-colors hover:bg-mist-2 sm:p-10">
              <Icon aria-hidden className="h-8 w-8 text-accent" strokeWidth={1.4} />
              <h3 className="mt-10 font-display text-[1.75rem] font-semibold leading-tight tracking-tight">{ind.name}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-ink-2">{ind.intro}</p>
              <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                Learn more <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
}
