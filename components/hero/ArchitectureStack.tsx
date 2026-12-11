"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

/* Hero visual: seven architecture planes assemble, then a trace lights the
   path from a strategic objective down to the controls that realize it.
   The legend on the left names each step of the active trace. The cycle
   pauses off-screen and is disabled for reduced-motion users. */

const VB_W = 560;
const VB_H = 600;
const CX = 280;
const W = 230;
const H = 62;
const TOP = 82;
const GAP = 72;

const layers = ["Strategy", "Capabilities", "Processes", "Information", "Applications", "Technology", "Security & governance"];

type N = { u: number; v: number; label: string };
const layerNodes: N[][] = [
  [{ u: -0.45, v: 0.35, label: "Customer growth" }, { u: 0.35, v: -0.25, label: "Digital channels" }, { u: 0.55, v: 0.55, label: "Cost efficiency" }, { u: -0.55, v: -0.45, label: "Regulatory confidence" }],
  [{ u: -0.35, v: 0.5, label: "Customer onboarding" }, { u: 0.4, v: 0.05, label: "Product management" }, { u: 0.65, v: 0.6, label: "Service assurance" }, { u: -0.4, v: -0.2, label: "Revenue management" }],
  [{ u: -0.3, v: 0.45, label: "e-KYC verification" }, { u: 0.3, v: 0.1, label: "Order-to-activate" }, { u: 0.6, v: 0.65, label: "Trouble-to-resolve" }],
  [{ u: -0.4, v: 0.4, label: "Customer profile" }, { u: 0.35, v: 0.0, label: "Product catalog" }, { u: 0.55, v: 0.6, label: "Service inventory" }],
  [{ u: -0.35, v: 0.55, label: "Onboarding app" }, { u: 0.3, v: 0.15, label: "CRM" }, { u: 0.7, v: 0.55, label: "Service assurance (OSS)" }, { u: -0.3, v: -0.1, label: "Billing" }],
  [{ u: -0.4, v: 0.45, label: "Hybrid cloud" }, { u: 0.3, v: 0.1, label: "API platform" }, { u: 0.6, v: 0.65, label: "Data centers" }],
  [{ u: -0.35, v: 0.5, label: "Identity & access" }, { u: 0.55, v: 0.6, label: "Compliance controls" }, { u: 0.3, v: 0.05, label: "Architecture review" }],
];

const traces = [
  { name: "Digital customer onboarding", path: [0, 0, 0, 0, 0, 0, 0] },
  { name: "New product launch", path: [1, 1, 1, 1, 1, 1, 2] },
  { name: "Service assurance", path: [2, 2, 2, 2, 2, 2, 1] },
  { name: "Regulatory reporting", path: [3, 3, 1, 0, 3, 2, 1] },
];

const yOf = (i: number) => TOP + i * GAP;
const pt = (i: number, n: N) => ({ x: CX + ((n.u - n.v) * W) / 2, y: yOf(i) + ((n.u + n.v) * H) / 2 });
const plane = (i: number) => {
  const y = yOf(i);
  return `${CX},${y - H} ${CX + W},${y} ${CX},${y + H} ${CX - W},${y}`;
};
const ease = [0.16, 1, 0.3, 1] as const;
const STEP = 0.16; // seconds between layers lighting up

export function ArchitectureStack({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [trace, setTrace] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduce) return setReady(true);
    const t = setTimeout(() => setReady(true), 2200);
    return () => clearTimeout(t);
  }, [reduce]);
  useEffect(() => {
    if (!ready || reduce || !inView) return;
    const id = setInterval(() => setTrace((t) => (t + 1) % traces.length), 5000);
    return () => clearInterval(id);
  }, [ready, reduce, inView]);

  const links = useMemo(() => {
    const m = new Map<string, { i: number; a: number; b: number }>();
    traces.forEach((t) => t.path.slice(0, -1).forEach((a, i) => m.set(`${i}-${a}-${t.path[i + 1]}`, { i, a, b: t.path[i + 1] })));
    return [...m.values()];
  }, []);

  const active = traces[trace];
  const d = active.path.map((n, i) => pt(i, layerNodes[i][n])).map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

  return (
    <div ref={ref} className={compact ? "relative" : "grid items-center gap-8 lg:grid-cols-[300px_1fr] lg:gap-4"}>
      {compact && (
        <p className="absolute left-0 top-0 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-white/40">
          Trace · <span className="text-mint">{active.name}</span>
        </p>
      )}
      {/* Legend */}
      {!compact && (
      <div className="order-2 lg:order-1" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p
            key={active.name}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4 }}
            className="font-display text-xl font-semibold tracking-tight text-white"
          >
            {active.name}
          </motion.p>
        </AnimatePresence>
        <p className="mt-1 text-sm text-white/45">Traced from objective to control</p>
        <ol className="mt-6 space-y-0.5">
          {layers.map((l, i) => (
            <li key={l} className="grid grid-cols-[110px_1fr] items-baseline gap-3 py-1.5 text-sm">
              <span className="text-white/35">{l}</span>
              <motion.span
                key={`${trace}-${i}`}
                initial={reduce || !ready ? false : { opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: reduce ? 0 : STEP * i, duration: 0.4 }}
                className="text-white/90"
              >
                {ready ? layerNodes[i][active.path[i]].label : "—"}
              </motion.span>
            </li>
          ))}
        </ol>
      </div>

      )}

      {/* Stack */}
      <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="order-1 mx-auto h-auto w-full max-w-[620px] lg:order-2" role="img" aria-label="Seven stacked enterprise architecture layers, from strategy to security and governance, connected so each objective can be traced to the systems and controls that realize it.">
        <defs>
          <linearGradient id="pf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1a2233" stopOpacity="0.95" />
            <stop offset="1" stopColor="#0d121b" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="pt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1a6fe0" stopOpacity="0.55" />
            <stop offset="1" stopColor="#0f1a2e" stopOpacity="0.9" />
          </linearGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {[...layers.keys()].reverse().map((i) => (
          <g key={i}>
            {i > 0 &&
              links
                .filter((l) => l.i === i - 1)
                .map((l) => {
                  const a = pt(i - 1, layerNodes[i - 1][l.a]);
                  const b = pt(i, layerNodes[i][l.b]);
                  return (
                    <motion.line
                      key={`${l.i}-${l.a}-${l.b}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke="#7cc0ff"
                      strokeOpacity={0.18}
                      initial={reduce ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, delay: reduce ? 0 : 1.3 + i * 0.06 }}
                    />
                  );
                })}
            <motion.g
              initial={reduce ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: reduce ? 0 : 0.2 + (layers.length - 1 - i) * 0.12, ease }}
            >
              <polygon points={plane(i)} fill={i === 0 ? "url(#pt)" : "url(#pf)"} stroke="#ffffff" strokeOpacity={i === 0 ? 0.35 : 0.1} />
              {layerNodes[i].map((n, k) => {
                const p = pt(i, n);
                const on = ready && active.path[i] === k;
                return (
                  <g key={k}>
                    <motion.circle cx={p.x} cy={p.y} fill="#6ee7c8" fillOpacity={0.16} initial={false} animate={{ r: on ? 12 : 0 }} transition={{ delay: on && !reduce ? STEP * i : 0, duration: 0.5 }} />
                    <motion.ellipse cx={p.x} cy={p.y} rx={4} ry={2.4} initial={false} animate={{ fill: on ? "#6ee7c8" : "#5f7391" }} transition={{ delay: on && !reduce ? STEP * i : 0, duration: 0.4 }} />
                  </g>
                );
              })}
            </motion.g>
          </g>
        ))}

        {ready && (
          <motion.path
            key={trace}
            d={d}
            fill="none"
            stroke="#6ee7c8"
            strokeWidth={1.8}
            strokeLinecap="round"
            filter="url(#glow)"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: STEP * 7, ease: "easeInOut" }}
          />
        )}
      </svg>
    </div>
  );
}
