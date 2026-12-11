"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { ServiceVisual } from "./ServiceVisual";

/* Index of the seven services. On wide screens, hovering or focusing a row
   previews that service's diagram and scope in a sticky panel. */
export function ServicesList() {
  const [active, setActive] = useState(0);
  const s = services[active];
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_400px] lg:gap-16">
      <ul className="border-t border-hair">
        {services.map((x, i) => (
          <li key={x.id} className="border-b border-hair">
            <Link
              href={`/services#${x.id}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[44px_1fr_auto] items-center gap-x-4 gap-y-1 py-6 sm:py-7"
            >
              <span className={`text-sm tabular-nums transition-colors ${i === active ? "text-brand" : "text-mute"}`}>{x.number}</span>
              <span className={`font-display text-[1.35rem] font-semibold tracking-tight transition-colors sm:text-[1.6rem] ${i === active ? "text-ink" : "text-ink/75"} group-hover:text-ink`}>
                {x.name}
              </span>
              <ArrowUpRight
                aria-hidden
                className={`h-5 w-5 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${i === active ? "text-brand" : "text-mute"}`}
              />
              <span className="col-start-2 text-[0.95rem] leading-relaxed text-mute lg:hidden">{x.lead}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="hidden lg:block">
        <div className="sticky top-28 overflow-hidden rounded-2xl bg-night text-white">
          <AnimatePresence mode="wait">
            <motion.div key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <div className="border-b border-white/10 p-7">
                <ServiceVisual kind={s.visual} />
              </div>
              <div className="p-7">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sky">{s.short}</p>
                <p className="mt-3 text-[1.05rem] leading-relaxed text-white/85">{s.lead}</p>
                <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-white/55">
                  {s.includes.slice(0, 4).map((x) => (
                    <li key={x} className="flex gap-2">
                      <span aria-hidden className="mt-[0.55em] h-1 w-1 shrink-0 bg-sky" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
