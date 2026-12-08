"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { stages } from "@/data/approach";

/* Full journey: a vertical transformation path whose spine draws as the
   visitor scrolls (scroll-linked, never scroll-jacked). */
export function ApproachJourney() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <ol ref={ref} className="relative">
      <div aria-hidden className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-line sm:left-[1.85rem]" />
      <motion.div
        aria-hidden
        className="absolute bottom-6 left-[1.35rem] top-6 w-px origin-top bg-brand-600 sm:left-[1.85rem]"
        style={{ scaleY: reduce ? 1 : progress }}
      />
      {stages.map((s, i) => (
        <motion.li
          key={s.id}
          id={s.id}
          className="relative grid grid-cols-[2.75rem_1fr] gap-4 pb-14 last:pb-0 sm:grid-cols-[3.75rem_1fr] sm:gap-8"
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-brand-600 bg-paper font-mono text-sm text-brand-700 sm:h-[3.75rem] sm:w-[3.75rem] sm:text-base">
            {s.number}
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-2xl font-semibold uppercase tracking-[0.06em] text-ink-900 sm:text-[1.7rem]">{s.name}</h3>
              <span className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-ink-400">Stage {i + 1} of 5</span>
            </div>
            <p className="mt-3 max-w-2xl leading-relaxed text-slate">{s.summary}</p>
            <div className="mt-6 grid gap-5 border-t border-line pt-5 sm:grid-cols-3">
              {[
                ["Inputs", s.inputs],
                ["Activities", s.activities],
                ["Outputs", s.outputs],
              ].map(([t, items]) => (
                <div key={t as string}>
                  <p className="eyebrow text-brand-600">{t as string}</p>
                  <ul className="mt-2 space-y-1.5 text-sm text-ink-800">
                    {(items as string[]).map((x) => (
                      <li key={x} className="flex gap-2">
                        <span aria-hidden className="mt-[0.6em] h-px w-2.5 shrink-0 bg-brand-600/60" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-6 rounded-lg bg-paper px-4 py-3 text-sm text-ink-800">
              <span className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-signal-700">Business value · </span>
              {s.value}
            </p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

/* Compact journey for the homepage: five connected stages along a path that
   draws once when it enters view. */
export function ApproachStrip() {
  const reduce = useReducedMotion();
  return (
    <div className="relative">
      <svg aria-hidden className="absolute left-0 right-0 top-[1.4rem] hidden h-2 w-full lg:block" preserveAspectRatio="none" viewBox="0 0 100 2">
        <line x1="0" y1="1" x2="100" y2="1" stroke="#dcd9d0" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <motion.line
          x1="0"
          y1="1"
          x2="100"
          y2="1"
          stroke="#055c9d"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
        {stages.map((s, i) => (
          <motion.li
            key={s.id}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: reduce ? 0 : 0.25 * i, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-600 bg-white font-mono text-sm text-brand-700 shadow-[0_0_0_6px_var(--color-paper)]">
              {s.number}
            </div>
            <h3 className="mt-5 text-lg font-semibold uppercase tracking-[0.08em] text-ink-900">{s.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate">{s.summary}</p>
            <p className="mt-3 border-t border-line pt-3 text-[0.8rem] leading-snug text-ink-800">
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-brand-600">Output · </span>
              {s.outputs.join(", ")}
            </p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
