"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { ServiceVisual } from "./ServiceVisual";

/* Interactive service index: a numbered list that drives a detail panel with a
   purpose-drawn diagram, scope, deliverables and outcomes. */
export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const s = services[active];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-10">
      <div role="tablist" aria-label="EA-Folks services" aria-orientation="vertical" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
        {services.map((x, i) => {
          const on = i === active;
          return (
            <button
              key={x.id}
              role="tab"
              id={`svc-tab-${x.id}`}
              aria-selected={on}
              aria-controls="svc-panel"
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                  e.preventDefault();
                  const n = (i + 1) % services.length;
                  setActive(n);
                  document.getElementById(`svc-tab-${services[n].id}`)?.focus();
                }
                if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                  e.preventDefault();
                  const n = (i + services.length - 1) % services.length;
                  setActive(n);
                  document.getElementById(`svc-tab-${services[n].id}`)?.focus();
                }
              }}
              tabIndex={on ? 0 : -1}
              className={`group relative shrink-0 rounded-full border px-4 py-2 text-left text-sm transition-colors lg:flex lg:w-full lg:items-baseline lg:gap-4 lg:rounded-none lg:border-0 lg:border-t lg:px-0 lg:py-4 lg:text-base ${
                on
                  ? "border-signal-400 bg-white/5 text-white lg:border-white/20 lg:bg-transparent"
                  : "border-white/15 text-ink-300 hover:text-white lg:border-white/10"
              }`}
            >
              <span className={`mr-2 font-mono text-[0.7rem] lg:mr-0 ${on ? "text-signal-400" : "text-ink-400"}`}>{x.number}</span>
              <span className="font-display font-medium lg:text-[1.15rem]">{x.short}</span>
              {on && <motion.span layoutId="svc-indicator" className="absolute -left-4 top-0 hidden h-full w-0.5 bg-signal-400 lg:block" />}
            </button>
          );
        })}
      </div>

      <div id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${s.id}`} className="min-h-[34rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={s.id}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-2xl border border-white/10 bg-ink-850"
          >
            <div className="grid gap-0 md:grid-cols-[1.25fr_1fr]">
              <div className="p-6 sm:p-8">
                <p className="eyebrow text-signal-400">Service {s.number} / 07</p>
                <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-[1.7rem]">{s.name}</h3>
                <p className="mt-3 text-[1.02rem] leading-relaxed text-brand-100">{s.lead}</p>
                <p className="mt-4 text-[0.94rem] leading-relaxed text-ink-300">{s.description}</p>
              </div>
              <div className="blueprint-grid flex items-center border-t border-white/10 bg-ink-900 p-6 md:border-l md:border-t-0">
                <ServiceVisual kind={s.visual} />
              </div>
            </div>
            <div className="grid gap-6 border-t border-white/10 p-6 sm:grid-cols-3 sm:p-8">
              <div>
                <p className="eyebrow text-ink-400">Scope</p>
                <ul className="mt-3 space-y-1.5 text-sm text-ink-200">
                  {s.includes.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span aria-hidden className="mt-[0.6em] h-px w-2.5 shrink-0 bg-signal-400" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow text-ink-400">Deliverables</p>
                <ul className="mt-3 space-y-1.5 text-sm text-ink-200">
                  {s.deliverables.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span aria-hidden className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-sm border border-brand-300" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow text-ink-400">Business outcomes</p>
                <ul className="mt-3 space-y-2 text-sm text-ink-200">
                  {s.outcomes.map((x) => (
                    <li key={x} className="leading-snug">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4 sm:px-8">
              <p className="text-sm text-ink-400">
                <span className="text-ink-300">When to engage:</span> {s.whenToEngage}
              </p>
              <Link href={`/services#${s.id}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-signal-300 hover:text-white">
                Service detail <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
