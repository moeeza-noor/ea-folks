"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data/industries";
import { IndustryVisual } from "./IndustryVisual";
import { industryIcon } from "./icons";

export function IndustriesShowcase() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const ind = industries[active];

  return (
    <div>
      <div role="tablist" aria-label="Industries" className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {industries.map((x, i) => {
          const Icon = industryIcon[x.id];
          const on = i === active;
          return (
            <button
              key={x.id}
              id={`ind-tab-${x.id}`}
              role="tab"
              aria-selected={on}
              aria-controls="ind-panel"
              onClick={() => setActive(i)}
              className={`group relative flex items-center gap-3 overflow-hidden rounded-xl border p-4 text-left transition-all duration-300 ${
                on ? "border-ink-900 bg-ink-900 text-white" : "border-line bg-white text-ink-900 hover:border-brand-600/50"
              }`}
            >
              <Icon aria-hidden className={`h-5 w-5 shrink-0 ${on ? "text-signal-400" : "text-brand-600"}`} strokeWidth={1.5} />
              <span>
                <span className="block font-display text-[0.95rem] font-semibold leading-tight sm:text-base">{x.name}</span>
                <span className={`mt-0.5 block font-mono text-[0.6rem] uppercase tracking-[0.12em] ${on ? "text-ink-300" : "text-ink-400"}`}>{x.standard}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div id="ind-panel" role="tabpanel" aria-labelledby={`ind-tab-${ind.id}`} className="mt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={ind.id}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-6 rounded-2xl border border-line bg-white p-5 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:gap-10"
          >
            <div className="paper-grid self-start rounded-xl border border-line bg-paper p-4">
              <IndustryVisual id={ind.id} />
              <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-ink-400">Reference sketch · illustrative</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-ink-900">{ind.name}</h3>
              <p className="mt-3 leading-relaxed text-slate">{ind.intro}</p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="eyebrow text-amber-600">Architecture challenges</p>
                  <ul className="mt-3 space-y-2 text-sm leading-snug text-ink-800">
                    {ind.challenges.map((c) => (
                      <li key={c} className="flex gap-2">
                        <span aria-hidden className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-amber-400" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="eyebrow text-brand-600">How EA helps</p>
                  <ul className="mt-3 space-y-2 text-sm leading-snug text-ink-800">
                    {ind.capabilities.map((c) => (
                      <li key={c} className="flex gap-2">
                        <span aria-hidden className="mt-[0.55em] h-px w-2.5 shrink-0 bg-brand-600" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-6 rounded-xl bg-brand-50 p-4">
                <p className="eyebrow text-brand-700">Potential outcomes</p>
                <ul className="mt-2 space-y-1 text-sm text-ink-800">
                  {ind.outcomes.map((o) => (
                    <li key={o}>— {o}</li>
                  ))}
                </ul>
              </div>
              <Link href={`/industries#${ind.id}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:text-brand-600">
                Explore {ind.short} architecture <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
        <p className="mt-4 text-xs text-ink-400">Sectors shown are areas of expertise and service focus — not a list of clients or completed projects.</p>
      </div>
    </div>
  );
}
