"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { domains, domainById, type DomainId } from "@/data/domains";

/* The six domains laid out the way architects reason about them: business on
   top, data and applications in the middle, technology underneath, security
   across, governance framing everything. Select one to see its role. */

const area: Record<Exclude<DomainId, "governance">, string> = {
  business: "md:col-span-2",
  data: "",
  application: "",
  technology: "md:col-span-2",
  security: "md:col-start-3 md:row-start-1 md:row-span-3",
};

export function DomainMap() {
  const [selected, setSelected] = useState<DomainId>("business");
  const reduce = useReducedMotion();
  const sel = domainById[selected];

  const related = (id: DomainId) =>
    id !== selected && (sel.relations.some((r) => r.to === id) || domainById[id].relations.some((r) => r.to === selected));

  const tone = (id: DomainId) =>
    id === selected
      ? "bg-ink text-white shadow-[0_20px_40px_-20px_rgba(11,13,18,0.6)]"
      : related(id)
        ? "bg-white text-ink ring-1 ring-accent/40"
        : "bg-white/60 text-ink/45 hover:bg-white hover:text-ink";

  const block = (id: Exclude<DomainId, "governance">) => {
    const d = domainById[id];
    return (
      <button
        key={id}
        type="button"
        onClick={() => setSelected(id)}
        aria-pressed={selected === id}
        aria-controls="domain-detail"
        className={`flex min-h-[7rem] flex-col justify-end rounded-2xl p-5 text-left transition-all duration-300 ${area[id]} ${tone(id)}`}
      >
        <span className="font-display text-lg font-semibold leading-tight tracking-tight sm:text-xl">{d.short}</span>
        <span className={`mt-1 text-xs ${selected === id ? "text-white/55" : "text-mute"}`}>Architecture</span>
      </button>
    );
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <div
        role="group"
        aria-label="Architecture domains. Select one to see its role and relationships."
        className={`rounded-2xl p-3 transition-colors duration-300 sm:p-4 ${selected === "governance" ? "bg-ink" : "bg-mist"}`}
      >
        <button
          type="button"
          onClick={() => setSelected("governance")}
          aria-pressed={selected === "governance"}
          aria-controls="domain-detail"
          className={`mb-3 flex w-full items-center justify-between rounded-2xl px-5 py-4 text-left transition-colors ${
            selected === "governance" ? "text-white" : related("governance") ? "bg-white ring-1 ring-accent/40" : "text-ink/60 hover:text-ink"
          }`}
        >
          <span className="font-display text-lg font-semibold tracking-tight">Governance</span>
          <span className={`text-xs ${selected === "governance" ? "text-white/55" : "text-mute"}`}>frames every domain</span>
        </button>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:grid-rows-3">
          {block("business")}
          {block("data")}
          {block("application")}
          {block("technology")}
          {block("security")}
        </div>
      </div>

      <div id="domain-detail" aria-live="polite" className="lg:pt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="display-md">{sel.name}</h3>
            <p className="lede mt-4">{sel.summary}</p>

            <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 text-[0.95rem] text-ink-2 sm:grid-cols-2">
              {sel.responsibilities.slice(0, 4).map((r) => (
                <li key={r} className="flex gap-3">
                  <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {r}
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-2 border-t border-hair pt-6 text-[0.95rem]">
              {sel.relations.slice(0, 2).map((r) => (
                <p key={r.to} className="text-mute">
                  <button type="button" onClick={() => setSelected(r.to)} className="text-left hover:text-ink">
                    {sel.short} <span className="text-ink">{r.verb}</span>{" "}
                    <span className="font-medium text-accent underline-offset-4 hover:underline">{domainById[r.to].short}</span>
                  </button>
                </p>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export const domainCount = domains.length;
