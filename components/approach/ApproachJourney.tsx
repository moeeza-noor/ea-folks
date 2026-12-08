"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { stages } from "@/data/approach";

const ease = [0.16, 1, 0.3, 1] as const;

/* Full journey: each stage as a clean row; a thin progress line fills as you scroll. */
export function ApproachJourney() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} className="relative">
      <div aria-hidden className="absolute bottom-0 left-0 top-0 hidden w-px bg-hair lg:block" />
      <motion.div aria-hidden className="absolute bottom-0 left-0 top-0 hidden w-px origin-top bg-accent lg:block" style={{ scaleY: reduce ? 1 : progress }} />
      {stages.map((s) => (
        <motion.li
          key={s.id}
          id={s.id}
          className="grid gap-6 border-t border-hair py-14 first:border-t-0 first:pt-0 lg:grid-cols-[320px_1fr] lg:gap-16 lg:pl-12"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 0.9, ease }}
        >
          <div>
            <p className="font-display text-6xl font-semibold tracking-tight text-hair">{s.number}</p>
            <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight">{s.name}</h3>
          </div>
          <div>
            <p className="lede">{s.summary}</p>
            <dl className="mt-8 grid gap-6 text-[0.95rem] sm:grid-cols-3">
              {(
                [
                  ["Inputs", s.inputs],
                  ["Activities", s.activities],
                  ["Outputs", s.outputs],
                ] as const
              ).map(([t, items]) => (
                <div key={t}>
                  <dt className="font-medium text-ink">{t}</dt>
                  <dd className="mt-2 space-y-1 leading-relaxed text-mute">
                    {items.map((x) => (
                      <p key={x}>{x}</p>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 rounded-2xl bg-mist px-5 py-4 text-ink-2">{s.value}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

/* Homepage version: five steps along a line that draws once in view. */
export function ApproachStrip() {
  const reduce = useReducedMotion();
  return (
    <div className="relative">
      <motion.div
        aria-hidden
        className="absolute left-0 right-0 top-[7px] hidden h-px origin-left bg-gradient-to-r from-accent via-accent/50 to-transparent lg:block"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.6, ease }}
      />
      <ol className="relative grid gap-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
        {stages.map((s, i) => (
          <motion.li
            key={s.id}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: reduce ? 0 : 0.15 * i, ease }}
          >
            <span aria-hidden className="block h-[15px] w-[15px] rounded-full border-[3px] border-white bg-accent shadow-[0_0_0_1px_rgba(26,111,224,0.35)]" />
            <p className="mt-6 text-sm text-mute">{s.number}</p>
            <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight">{s.name}</h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">{s.summary}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
