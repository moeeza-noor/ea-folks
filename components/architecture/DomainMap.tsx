"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { domains, domainById, type DomainId } from "@/data/domains";

/* Signature interactive: the six architecture domains arranged the way
   architects actually reason about them — business on top, data and
   applications in the middle, technology as the foundation, security as a
   cross-cutting concern and governance as the frame around everything. */

const area: Record<DomainId, string> = {
  business: "md:col-start-1 md:col-end-3 md:row-start-1",
  data: "md:col-start-1 md:row-start-2",
  application: "md:col-start-2 md:row-start-2",
  technology: "md:col-start-1 md:col-end-3 md:row-start-3",
  security: "md:col-start-3 md:row-start-1 md:row-end-4",
  governance: "",
};

export function DomainMap() {
  const [selected, setSelected] = useState<DomainId>("business");
  const reduce = useReducedMotion();
  const sel = domainById[selected];

  // Relationship of each domain to the selected one (outgoing first, then incoming).
  const relationTo = (id: DomainId): string | null => {
    if (id === selected) return null;
    const out = sel.relations.find((r) => r.to === id);
    if (out) return out.verb;
    const inc = domainById[id].relations.find((r) => r.to === selected);
    if (inc) return `${inc.verb} ←`;
    return null;
  };

  const state = (id: DomainId) => (id === selected ? "selected" : relationTo(id) ? "related" : "idle");

  const renderBlock = (id: Exclude<DomainId, "governance">) => {
    const d = domainById[id];
    const s = state(id);
    const rel = relationTo(id);
    return (
      <button
        key={id}
        type="button"
        onClick={() => setSelected(id)}
        aria-pressed={s === "selected"}
        aria-controls="domain-detail"
        className={`group relative flex h-full min-h-[8.5rem] w-full flex-col items-start justify-between overflow-hidden rounded-xl border p-4 text-left transition-all duration-300 sm:p-5 ${area[id]} ${
          s === "selected"
            ? "border-signal-400 bg-brand-600 text-white shadow-[0_0_0_4px_rgb(95_225_209/0.15),0_20px_40px_-20px_rgb(5_92_157/0.8)]"
            : s === "related"
              ? "border-brand-400/70 bg-ink-800 text-white"
              : "border-white/10 bg-ink-850 text-ink-300 hover:border-white/30 hover:text-white"
        }`}
      >
        <span className={`font-mono text-[0.68rem] tracking-[0.14em] ${s === "selected" ? "text-signal-300" : "text-ink-400"}`}>{d.code}</span>
        <span className="mt-5 block">
          {rel && (
            <span className="mb-2 inline-block rounded-full border border-brand-400/40 bg-brand-600/20 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-brand-300">
              {rel}
            </span>
          )}
          <span className={`block font-display font-semibold leading-tight ${id === "security" ? "text-lg" : "text-lg sm:text-xl"}`}>{d.name}</span>
          <span className={`mt-1.5 hidden text-[0.82rem] leading-snug sm:block ${s === "selected" ? "text-brand-100" : "text-ink-400"}`}>
            {d.question}
          </span>
        </span>
      </button>
    );
  };

  const gov = state("governance");
  const govRel = relationTo("governance");

  return (
    <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
      {/* The map */}
      <div
        className={`relative flex flex-col rounded-2xl border-2 p-3 pt-0 transition-colors duration-300 sm:p-4 sm:pt-0 ${
          gov === "selected" ? "border-signal-400 bg-brand-600/15" : gov === "related" ? "border-brand-400/60" : "border-dashed border-white/15"
        }`}
        role="group"
        aria-label="Enterprise architecture domain map. Select a domain to see its responsibilities and relationships."
      >
        <button
          type="button"
          onClick={() => setSelected("governance")}
          aria-pressed={gov === "selected"}
          aria-controls="domain-detail"
          className={`mb-3 flex w-full flex-wrap items-center justify-between gap-2 rounded-b-lg px-3 py-3 text-left transition-colors sm:mb-4 ${
            gov === "selected" ? "bg-brand-600 text-white" : "text-ink-300 hover:text-white"
          }`}
        >
          <span className="flex items-center gap-3">
            <span className={`font-mono text-[0.68rem] tracking-[0.14em] ${gov === "selected" ? "text-signal-300" : "text-ink-400"}`}>AG</span>
            <span className="font-display font-semibold">Architecture Governance</span>
            <span className="hidden font-mono text-[0.62rem] uppercase tracking-[0.12em] text-ink-400 sm:inline">frames every domain</span>
          </span>
          {govRel && (
            <span className="rounded-full border border-brand-400/40 bg-brand-600/20 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-brand-300">
              {govRel}
            </span>
          )}
        </button>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 flex-1 md:grid-cols-[1fr_1fr_0.8fr] md:grid-rows-[1fr_1.15fr_1fr] sm:gap-4">
          {renderBlock("business")}
          {renderBlock("data")}
          {renderBlock("application")}
          {renderBlock("technology")}
          {renderBlock("security")}
        </div>

        <p className="mt-4 px-1 pb-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink-400">
          Business anchors · Data & applications realize · Technology hosts · Security cuts across · Governance frames
        </p>
      </div>

      {/* Detail panel */}
      <div id="domain-detail" aria-live="polite" className="relative min-h-[30rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={reduce ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-white/10 bg-ink-850/80 p-6 sm:p-8"
          >
            <p className="eyebrow text-signal-400">
              {sel.code} · Domain {String(domains.findIndex((d) => d.id === selected) + 1).padStart(2, "0")} of 06
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">{sel.name}</h3>
            <p className="mt-3 leading-relaxed text-ink-300">{sel.summary}</p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-ink-400">Responsibilities</p>
                <ul className="mt-3 space-y-1.5 text-sm text-ink-200">
                  {sel.responsibilities.map((r) => (
                    <li key={r} className="flex gap-2">
                      <span aria-hidden className="mt-[0.6em] h-px w-2.5 shrink-0 bg-signal-400" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow text-ink-400">Typical deliverables</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {sel.deliverables.map((d) => (
                    <li key={d} className="rounded border border-white/10 bg-white/5 px-2 py-1 text-[0.78rem] text-ink-200">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="eyebrow text-ink-400">Relationships</p>
              <ul className="mt-3 space-y-3">
                {sel.relations.map((r) => (
                  <li key={r.to} className="text-sm">
                    <button type="button" onClick={() => setSelected(r.to)} className="group flex flex-wrap items-center gap-x-1.5 text-left text-white hover:text-signal-300">
                      <span className="text-ink-400">{sel.short}</span>
                      <span className="text-brand-300">{r.verb}</span>
                      <ArrowRight aria-hidden className="h-3.5 w-3.5 text-ink-400 group-hover:text-signal-300" />
                      <span className="font-medium underline decoration-white/20 underline-offset-4">{domainById[r.to].short}</span>
                    </button>
                    <p className="mt-0.5 text-ink-400">{r.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl bg-brand-600/15 p-4 text-sm leading-relaxed text-brand-100">
              <span className="font-medium text-white">Why it matters: </span>
              {sel.contribution}
            </div>

            <div className="mt-6 flex items-center justify-between text-sm">
              {(() => {
                const i = domains.findIndex((d) => d.id === selected);
                const prev = domains[(i + domains.length - 1) % domains.length];
                const next = domains[(i + 1) % domains.length];
                return (
                  <>
                    <button type="button" onClick={() => setSelected(prev.id)} className="inline-flex items-center gap-1.5 text-ink-400 hover:text-white">
                      <ArrowLeft aria-hidden className="h-4 w-4" /> {prev.short}
                    </button>
                    <button type="button" onClick={() => setSelected(next.id)} className="inline-flex items-center gap-1.5 text-ink-400 hover:text-white">
                      {next.short} <ArrowRight aria-hidden className="h-4 w-4" />
                    </button>
                  </>
                );
              })()}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
