"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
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
                className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${on ? "bg-ink text-white" : "text-mute hover:bg-mist hover:text-ink"}`}
              >
                {v.label.replace(" view", "")}
              </button>
            );
          })}
        </div>
        <button
          role="tab"
          aria-selected={inScenario}
          aria-controls="explorer-panel"
          onClick={() => setMode({ kind: "scenario", step: 0 })}
          className={`inline-flex shrink-0 items-center gap-2 self-start rounded-full px-4 py-2 text-sm font-medium transition-colors lg:self-auto ${
            inScenario ? "bg-accent text-white" : "bg-accent-soft text-accent hover:bg-accent/15"
          }`}
        >
          Example: a bank’s digital onboarding
        </button>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_340px] xl:gap-10">
        <div className="card relative p-4 sm:p-8">
          <div ref={wrap} className="relative">
            <svg aria-hidden className="pointer-events-none absolute inset-0 overflow-visible" width={size.w} height={size.h}>
              {lines.map((l) => {
                const s = lineState(l.a, l.b);
                return (
                  <path
                    key={l.key}
                    d={l.d}
                    fill="none"
                    className={`transition-[stroke,stroke-opacity] duration-500 ${s === "strong" && (inScenario || mode.kind === "node") && !reduce ? "dash-flow" : ""}`}
                    stroke={s === "dim" ? "#c9ccd4" : "#1a6fe0"}
                    strokeOpacity={s === "strong" ? 0.9 : s === "soft" ? 0.35 : 0.35}
                    strokeWidth={s === "strong" ? 1.6 : 1}
                  />
                );
              })}
            </svg>

            <ol className="relative space-y-5 sm:space-y-6">
              {layers.map((layer) => {
                const layerNodes = nodes.filter((n) => n.layer === layer.id);
                const live = layerNodes.some((n) => nodeState(n.id) !== "dim");
                return (
                  <li key={layer.id} className="grid gap-2 md:grid-cols-[120px_1fr] md:items-center md:gap-6">
                    <span className={`text-sm transition-colors duration-300 ${live ? "text-ink" : "text-mute/60"}`}>{layer.label}</span>
                    <ul className="flex flex-wrap gap-2">
                      {layerNodes.map((n) => {
                        const s = nodeState(n.id);
                        const selected = mode.kind === "node" && mode.id === n.id;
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
                              title={n.kind}
                              className={`rounded-full px-3.5 py-2 text-[0.8rem] font-medium transition-all duration-300 sm:text-[0.85rem] ${
                                selected || s === "strong"
                                  ? inScenario
                                    ? "bg-accent text-white shadow-[0_8px_20px_-8px_rgba(26,111,224,0.7)]"
                                    : "bg-ink text-white shadow-[0_8px_20px_-10px_rgba(11,13,18,0.6)]"
                                  : s === "soft"
                                    ? "bg-white text-ink shadow-[0_1px_2px_rgba(10,20,40,0.08)]"
                                    : "bg-white/50 text-ink/35 hover:text-ink"
                              }`}
                            >
                              {n.label}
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
          <p className="mt-8 text-sm text-mute">Tip: select any component to trace what it depends on — and what depends on it.</p>
        </div>

        <div id="explorer-panel" role="tabpanel" aria-live="polite" className="xl:pt-6">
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
              {mode.kind === "scenario" && <ScenarioPanel step={mode.step} onStep={(s) => setMode({ kind: "scenario", step: s })} />}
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
      <p className="text-sm text-mute">{v.stakeholder}</p>
      <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{v.label}</h3>
      <p className="mt-4 leading-relaxed text-ink-2">{v.description}</p>
      <p className="mt-6 border-t border-hair pt-6 leading-relaxed text-ink">{v.influence}</p>
    </div>
  );
}

function NodePanel({ id, onClear }: { id: string; onClear: () => void }) {
  const n = nodeById[id];
  const up = [...upstream(id)].map((x) => nodeById[x]);
  const down = [...downstream(id)].map((x) => nodeById[x]);
  const touched = new Set([...up, ...down].map((x) => x.layer));
  return (
    <div>
      <p className="text-sm text-mute">{n.kind}</p>
      <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{n.label}</h3>
      <p className="mt-6 font-display text-5xl font-semibold tracking-tight text-accent">{up.length + down.length}</p>
      <p className="mt-1 text-ink-2">components affected across {touched.size} layers if this changes.</p>
      {up.length > 0 && (
        <p className="mt-6 text-sm leading-relaxed text-mute">
          <span className="text-ink">Serves</span> {up.map((x) => x.label).join(", ")}
        </p>
      )}
      {down.length > 0 && (
        <p className="mt-3 text-sm leading-relaxed text-mute">
          <span className="text-ink">Depends on</span> {down.map((x) => x.label).join(", ")}
        </p>
      )}
      <button type="button" onClick={onClear} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
        <RotateCcw aria-hidden className="h-3.5 w-3.5" /> Clear
      </button>
    </div>
  );
}

function ScenarioPanel({ step, onStep }: { step: number; onStep: (s: number) => void }) {
  const s = scenario.steps[step];
  const last = scenario.steps.length - 1;
  return (
    <div>
      <p className="text-sm text-mute">Illustrative example · not a client engagement</p>
      <ol className="mt-4 flex gap-1" aria-label="Steps">
        {scenario.steps.map((x, i) => (
          <li key={x.title} className="flex-1">
            <button
              type="button"
              onClick={() => onStep(i)}
              aria-label={`Step ${i + 1}: ${x.title}`}
              aria-current={i === step ? "step" : undefined}
              className={`block h-1 w-full rounded-full transition-colors ${i <= step ? "bg-accent" : "bg-hair hover:bg-mute/40"}`}
            />
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-mute">
        {step + 1} / {last + 1}
      </p>
      <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight">{s.title}</h3>
      <p className="mt-4 leading-relaxed text-ink-2">{s.text}</p>
      <div className="mt-8 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onStep(Math.max(0, step - 1))}
          disabled={step === 0}
          aria-label="Previous step"
          className="rounded-full bg-mist p-2.5 text-ink transition-colors hover:bg-mist-2 disabled:opacity-40"
        >
          <ArrowLeft aria-hidden className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onStep(step < last ? step + 1 : 0)}
          className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-ink/85"
        >
          {step < last ? (
            <>
              Next <ArrowRight aria-hidden className="h-4 w-4" />
            </>
          ) : (
            <>
              <RotateCcw aria-hidden className="h-4 w-4" /> Start again
            </>
          )}
        </button>
      </div>
    </div>
  );
}
