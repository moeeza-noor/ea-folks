"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, Crosshair } from "lucide-react";
import { edges, layers, nodeById, nodes, scenario, views, type ViewId } from "@/data/explorer";

/* ─────────────────────────────────────────────────────────────────────────────
   Interactive Enterprise Architecture Explorer
   One architecture model, three ways to read it:
     • Viewpoints — Business / Information / Application / Technology / Governance
     • Impact trace — select any component to see everything it depends on and
       everything that depends on it
     • Illustrative scenario — a bank's digital-onboarding objective traced
       step by step through every layer
   Components are HTML (so they wrap responsively and stay accessible); the
   relationship lines are an SVG overlay measured from the DOM.
   ──────────────────────────────────────────────────────────────────────────── */

type Mode = { kind: "view"; view: ViewId } | { kind: "node"; id: string; from: ViewId } | { kind: "scenario"; step: number };
type Line = { key: string; d: string; a: string; b: string };

const upstream = (id: string) => {
  const out = new Set<string>();
  const stack = [id];
  while (stack.length) {
    const cur = stack.pop()!;
    for (const [a, b] of edges) if (b === cur && !out.has(a)) (out.add(a), stack.push(a));
  }
  return out;
};
const downstream = (id: string) => {
  const out = new Set<string>();
  const stack = [id];
  while (stack.length) {
    const cur = stack.pop()!;
    for (const [a, b] of edges) if (a === cur && !out.has(b)) (out.add(b), stack.push(b));
  }
  return out;
};

export function ArchitectureExplorer({ defaultMode = "view" }: { defaultMode?: "view" | "scenario" }) {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>(defaultMode === "scenario" ? { kind: "scenario", step: 0 } : { kind: "view", view: "all" });
  const wrap = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [lines, setLines] = useState<Line[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  /* ── measure chip positions and build connector paths ── */
  const measure = useCallback(() => {
    const el = wrap.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const next: Line[] = [];
    for (const [a, b] of edges) {
      const ea = chipRefs.current[a];
      const eb = chipRefs.current[b];
      if (!ea || !eb) continue;
      const ra = ea.getBoundingClientRect();
      const rb = eb.getBoundingClientRect();
      const x1 = ra.left + ra.width / 2 - box.left;
      const y1 = ra.bottom - box.top;
      const x2 = rb.left + rb.width / 2 - box.left;
      const y2 = rb.top - box.top;
      const my = (y1 + y2) / 2;
      next.push({ key: `${a}>${b}`, a, b, d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}` });
    }
    setLines(next);
    setSize({ w: box.width, h: box.height });
  }, []);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(() => measure());
    if (wrap.current) ro.observe(wrap.current);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => ro.disconnect();
  }, [measure]);

  /* ── derive highlight state from the current mode ── */
  const { strong, soft, visited } = useMemo(() => {
    if (mode.kind === "view") {
      const v = views.find((x) => x.id === mode.view)!;
      return { strong: new Set(v.focus), soft: new Set(v.context), visited: new Set<string>() };
    }
    if (mode.kind === "node") {
      const lineage = new Set([...upstream(mode.id), ...downstream(mode.id)]);
      return { strong: new Set([mode.id]), soft: lineage, visited: new Set<string>() };
    }
    const prev = scenario.steps.slice(0, mode.step).flatMap((s) => s.nodes);
    return { strong: new Set(scenario.steps[mode.step].nodes), soft: new Set(prev), visited: new Set(prev) };
  }, [mode]);

  const nodeState = (id: string) => (strong.has(id) ? "strong" : soft.has(id) ? "soft" : "dim");
  const lineState = (a: string, b: string) => {
    const sa = nodeState(a);
    const sb = nodeState(b);
    if (sa === "dim" || sb === "dim") return "dim";
    if (mode.kind === "view" && mode.view === "all") return "soft";
    if (mode.kind === "view" && sa === "soft" && sb === "soft") return "dim";
    if (mode.kind === "scenario") return sa === "strong" || sb === "strong" ? "strong" : "soft";
    if (mode.kind === "node") {
      const up = upstream(mode.id);
      const down = downstream(mode.id);
      const onDown = (a === mode.id || down.has(a)) && down.has(b);
      const onUp = (b === mode.id || up.has(b)) && up.has(a);
      if (!onDown && !onUp) return "dim";
      return a === mode.id || b === mode.id ? "strong" : "soft";
    }
    return "strong";
  };

  const activeView: ViewId = mode.kind === "view" ? mode.view : mode.kind === "node" ? mode.from : "all";
  const inScenario = mode.kind === "scenario";

  const selectNode = (id: string) => {
    if (mode.kind === "node" && mode.id === id) setMode({ kind: "view", view: mode.from });
    else setMode({ kind: "node", id, from: activeView });
  };

  /* ── keyboard: arrow keys move between scenario steps ── */
  useEffect(() => {
    if (!inScenario) return;
    const onKey = (e: KeyboardEvent) => {
      if (!(document.activeElement && wrap.current?.parentElement?.parentElement?.contains(document.activeElement))) return;
      if (e.key === "ArrowRight") setMode((m) => (m.kind === "scenario" ? { kind: "scenario", step: Math.min(m.step + 1, scenario.steps.length - 1) } : m));
      if (e.key === "ArrowLeft") setMode((m) => (m.kind === "scenario" ? { kind: "scenario", step: Math.max(m.step - 1, 0) } : m));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inScenario]);

  return (
    <div>
      {/* Mode / view selector */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Architecture viewpoints" className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1">
          {views.map((v) => {
            const on = !inScenario && activeView === v.id;
            return (
              <button
                key={v.id}
                role="tab"
                aria-selected={on}
                aria-controls="explorer-panel"
                onClick={() => setMode({ kind: "view", view: v.id })}
                className={`shrink-0 rounded-full border px-3.5 py-2 text-sm transition-colors ${
                  on ? "border-ink-900 bg-ink-900 text-white" : "border-line bg-white text-slate hover:border-ink-900/40 hover:text-ink-900"
                }`}
              >
                {v.label}
              </button>
            );
          })}
        </div>
        <button
          role="tab"
          aria-selected={inScenario}
          aria-controls="explorer-panel"
          onClick={() => setMode({ kind: "scenario", step: 0 })}
          className={`inline-flex shrink-0 items-center gap-2 self-start rounded-full border px-4 py-2 text-sm font-medium transition-colors lg:self-auto ${
            inScenario ? "border-brand-600 bg-brand-600 text-white" : "border-brand-600/40 bg-brand-50 text-brand-700 hover:bg-brand-100"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${inScenario ? "bg-signal-400" : "bg-brand-600"}`} />
          Illustrative scenario: digital onboarding
        </button>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_350px]">
        {/* Diagram */}
        <div className="paper-grid relative overflow-hidden rounded-2xl border border-line bg-white p-3 sm:p-5">
          <div ref={wrap} className="relative">
            <svg aria-hidden className="pointer-events-none absolute inset-0 overflow-visible" width={size.w} height={size.h}>
              {lines.map((l) => {
                const s = lineState(l.a, l.b);
                return (
                  <path
                    key={l.key}
                    d={l.d}
                    fill="none"
                    className={`transition-[stroke,stroke-opacity,stroke-width] duration-500 ${s === "strong" && (inScenario || mode.kind === "node") && !reduce ? "dash-flow" : ""}`}
                    stroke={s === "strong" ? (inScenario ? "#0b7a70" : "#055c9d") : s === "soft" ? "#3d93d8" : "#c9d5e3"}
                    strokeOpacity={s === "strong" ? 0.95 : s === "soft" ? 0.55 : 0.35}
                    strokeWidth={s === "strong" ? 1.8 : 1.1}
                  />
                );
              })}
            </svg>

            <ol className="relative space-y-4 sm:space-y-5">
              {layers.map((layer) => {
                const layerNodes = nodes.filter((n) => n.layer === layer.id);
                const layerLive = layerNodes.some((n) => nodeState(n.id) !== "dim");
                return (
                  <li key={layer.id} className="grid gap-2 md:grid-cols-[132px_1fr] md:items-center md:gap-4">
                    <div className={`flex items-baseline gap-2 transition-opacity duration-300 md:block ${layerLive ? "opacity-100" : "opacity-45"}`}>
                      <span className="font-mono text-[0.66rem] tracking-[0.14em] text-ink-400">{layer.code}</span>
                      <span className="font-display text-[0.86rem] font-semibold text-ink-900 md:mt-0.5 md:block">{layer.label}</span>
                    </div>
                    <ul className="flex flex-wrap gap-2">
                      {layerNodes.map((n) => {
                        const s = nodeState(n.id);
                        const selected = mode.kind === "node" && mode.id === n.id;
                        const current = inScenario && s === "strong";
                        return (
                          <li key={n.id}>
                            <button
                              ref={(el) => {
                                chipRefs.current[n.id] = el;
                              }}
                              type="button"
                              onClick={() => selectNode(n.id)}
                              aria-pressed={selected}
                              aria-label={`${n.label} (${n.kind}). Trace dependencies.`}
                              className={`relative rounded-lg border px-2.5 py-1.5 text-left transition-all duration-300 sm:px-3 sm:py-2 ${
                                selected
                                  ? "border-ink-900 bg-ink-900 text-white shadow-lg"
                                  : current
                                    ? "border-signal-700 bg-ink-900 text-white shadow-[0_0_0_3px_rgb(95_225_209/0.35)]"
                                    : s === "strong"
                                      ? "border-brand-600 bg-brand-600 text-white shadow-[0_8px_20px_-12px_rgb(5_92_157/0.9)]"
                                      : s === "soft"
                                        ? "border-brand-400/60 bg-brand-50 text-ink-900"
                                        : "border-line bg-white text-ink-400 opacity-70 hover:opacity-100"
                              }`}
                            >
                              <span
                                className={`block font-mono text-[0.56rem] uppercase tracking-[0.1em] ${
                                  selected || current || s === "strong" ? "text-white/70" : "text-ink-400"
                                }`}
                              >
                                {n.kind}
                              </span>
                              <span className="block text-[0.74rem] font-medium leading-tight sm:text-[0.8rem]">{n.label}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                );
              })}
            </ol>
          </div>
          <p className="mt-5 flex items-center gap-2 border-t border-line pt-3 text-[0.78rem] text-slate">
            <Crosshair aria-hidden className="h-3.5 w-3.5 text-brand-600" />
            Select any component to trace what it depends on and what depends on it.
          </p>
        </div>

        {/* Explanation panel */}
        <div id="explorer-panel" role="tabpanel" aria-live="polite" className="rounded-2xl border border-line bg-white p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={JSON.stringify(mode)}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              {mode.kind === "view" && <ViewPanel id={mode.view} />}
              {mode.kind === "node" && <NodePanel id={mode.id} onClear={() => setMode({ kind: "view", view: mode.from })} />}
              {mode.kind === "scenario" && (
                <ScenarioPanel
                  step={mode.step}
                  onStep={(s) => setMode({ kind: "scenario", step: s })}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function ViewPanel({ id }: { id: ViewId }) {
  const v = views.find((x) => x.id === id)!;
  return (
    <div>
      <p className="eyebrow text-brand-600">Viewpoint</p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink-900">{v.label}</h3>
      <p className="mt-1 text-sm text-ink-400">Stakeholders: {v.stakeholder}</p>
      <p className="mt-4 text-[0.95rem] leading-relaxed text-slate">{v.description}</p>
      <p className="eyebrow mt-6 text-ink-400">Concerns addressed</p>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {v.concerns.map((c) => (
          <li key={c} className="rounded border border-line bg-paper px-2 py-1 text-[0.78rem] text-ink-800">
            {c}
          </li>
        ))}
      </ul>
      <div className="mt-6 border-l-2 border-brand-600 pl-4">
        <p className="eyebrow text-ink-400">How decisions ripple</p>
        <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-800">{v.influence}</p>
      </div>
    </div>
  );
}

function NodePanel({ id, onClear }: { id: string; onClear: () => void }) {
  const n = nodeById[id];
  const up = [...upstream(id)].map((x) => nodeById[x]);
  const down = [...downstream(id)].map((x) => nodeById[x]);
  const layerLabel = (l: string) => layers.find((x) => x.id === l)!.label;
  const touched = new Set([...up, ...down].map((x) => x.layer));
  return (
    <div>
      <p className="eyebrow text-brand-600">Impact trace</p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink-900">{n.label}</h3>
      <p className="mt-1 text-sm text-ink-400">
        {n.kind} · {layerLabel(n.layer)} layer
      </p>
      <p className="mt-4 text-[0.95rem] leading-relaxed text-slate">
        A change to this component touches <strong className="text-ink-900">{up.length + down.length} other components</strong> across{" "}
        <strong className="text-ink-900">{touched.size} layers</strong>. This is the kind of impact analysis architecture makes visible
        before a decision is taken.
      </p>
      {up.length > 0 && (
        <div className="mt-5">
          <p className="eyebrow text-ink-400">Serves / is driven by ({up.length})</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-800">{up.map((x) => x.label).join(" · ")}</p>
        </div>
      )}
      {down.length > 0 && (
        <div className="mt-5">
          <p className="eyebrow text-ink-400">Depends on / realized by ({down.length})</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-800">{down.map((x) => x.label).join(" · ")}</p>
        </div>
      )}
      <button type="button" onClick={onClear} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:text-brand-600">
        <RotateCcw aria-hidden className="h-4 w-4" /> Clear trace
      </button>
    </div>
  );
}

function ScenarioPanel({ step, onStep }: { step: number; onStep: (s: number) => void }) {
  const s = scenario.steps[step];
  const last = scenario.steps.length - 1;
  return (
    <div>
      <p className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-amber-600">
        Illustrative scenario · not a client engagement
      </p>
      <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-ink-900">{scenario.title}</h3>

      <ol className="mt-4 flex gap-1" aria-label="Scenario steps">
        {scenario.steps.map((x, i) => (
          <li key={x.title} className="flex-1">
            <button
              type="button"
              onClick={() => onStep(i)}
              aria-label={`Step ${i + 1}: ${x.title}`}
              aria-current={i === step ? "step" : undefined}
              className={`block h-1.5 w-full rounded-full transition-colors ${i < step ? "bg-brand-400" : i === step ? "bg-signal-700" : "bg-line hover:bg-ink-200"}`}
            />
          </li>
        ))}
      </ol>

      <p className="eyebrow mt-5 text-ink-400">
        Step {step + 1} of {last + 1} · {layers.find((l) => l.id === s.layer)!.label}
      </p>
      <p className="mt-1.5 font-display text-xl font-semibold text-ink-900">{s.title}</p>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-slate">{s.text}</p>

      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onStep(Math.max(0, step - 1))}
          disabled={step === 0}
          className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-sm text-ink-800 transition-colors hover:border-ink-900 disabled:opacity-40"
        >
          <ArrowLeft aria-hidden className="h-4 w-4" /> Back
        </button>
        {step < last ? (
          <button
            type="button"
            onClick={() => onStep(step + 1)}
            className="inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-700"
          >
            Next layer <ArrowRight aria-hidden className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onStep(0)}
            className="inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-700"
          >
            <RotateCcw aria-hidden className="h-4 w-4" /> Restart
          </button>
        )}
      </div>
      <p className="mt-5 text-xs leading-relaxed text-ink-400">{scenario.intro}</p>
    </div>
  );
}
