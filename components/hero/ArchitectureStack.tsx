"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

/* ─────────────────────────────────────────────────────────────────────────────
   The Enterprise in Alignment — hero visualization.
   Seven isometric architecture planes assemble from the foundations upward.
   Connections are then drawn between them, and a "trace" periodically lights a
   path from a strategic objective down to the platforms and controls that
   realize it. The trace cycle pauses when the hero is off-screen and is
   disabled for users who prefer reduced motion.
   ──────────────────────────────────────────────────────────────────────────── */

const VB_W = 672;
const VB_H = 690;
const CX = 232;
const W = 212; // half-width of a plane
const H = 58; // half-height of a plane
const TOP = 80;
const GAP = 82;

const layers = [
  "Business Strategy",
  "Business Capabilities",
  "Business Processes",
  "Data & Information",
  "Applications",
  "Technology Infrastructure",
  "Security & Governance",
];

type N = { u: number; v: number; label: string };

const layerNodes: N[][] = [
  [
    { u: -0.45, v: 0.35, label: "Customer growth" },
    { u: 0.35, v: -0.25, label: "Digital channels" },
    { u: 0.55, v: 0.55, label: "Cost efficiency" },
    { u: -0.55, v: -0.45, label: "Regulatory confidence" },
  ],
  [
    { u: -0.35, v: 0.5, label: "Customer onboarding" },
    { u: 0.4, v: 0.05, label: "Product management" },
    { u: 0.65, v: 0.6, label: "Service assurance" },
    { u: -0.4, v: -0.2, label: "Revenue management" },
  ],
  [
    { u: -0.3, v: 0.45, label: "e-KYC verification" },
    { u: 0.3, v: 0.1, label: "Order-to-activate" },
    { u: 0.6, v: 0.65, label: "Trouble-to-resolve" },
  ],
  [
    { u: -0.4, v: 0.4, label: "Customer profile" },
    { u: 0.35, v: 0.0, label: "Product catalog" },
    { u: 0.55, v: 0.6, label: "Service inventory" },
  ],
  [
    { u: -0.35, v: 0.55, label: "Onboarding app" },
    { u: 0.3, v: 0.15, label: "CRM" },
    { u: 0.7, v: 0.55, label: "Service assurance (OSS)" },
    { u: -0.3, v: -0.1, label: "Billing" },
  ],
  [
    { u: -0.4, v: 0.45, label: "Hybrid cloud" },
    { u: 0.3, v: 0.1, label: "API platform" },
    { u: 0.6, v: 0.65, label: "Data centers" },
  ],
  [
    { u: -0.35, v: 0.5, label: "Identity & access" },
    { u: 0.55, v: 0.6, label: "Compliance controls" },
    { u: 0.3, v: 0.05, label: "Architecture review" },
  ],
];

// Each trace picks one node index per layer (top → bottom).
const traces: { name: string; path: number[] }[] = [
  { name: "Digital customer onboarding", path: [0, 0, 0, 0, 0, 0, 0] },
  { name: "New product launch", path: [1, 1, 1, 1, 1, 1, 2] },
  { name: "Service assurance", path: [2, 2, 2, 2, 2, 2, 1] },
  { name: "Regulatory reporting", path: [3, 3, 1, 0, 3, 2, 1] },
];

const yOf = (i: number) => TOP + i * GAP;
const pt = (i: number, n: N) => ({ x: CX + ((n.u - n.v) * W) / 2, y: yOf(i) + ((n.u + n.v) * H) / 2 });
const planePoints = (i: number) => {
  const y = yOf(i);
  return `${CX},${y - H} ${CX + W},${y} ${CX},${y + H} ${CX - W},${y}`;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function ArchitectureStack() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduce = useReducedMotion();
  const [trace, setTrace] = useState(0);
  const [assembled, setAssembled] = useState(false);

  const ASSEMBLE = 2.6; // seconds until the first trace starts

  useEffect(() => {
    if (reduce) {
      setAssembled(true);
      return;
    }
    const t = setTimeout(() => setAssembled(true), ASSEMBLE * 1000);
    return () => clearTimeout(t);
  }, [reduce]);

  useEffect(() => {
    if (!assembled || reduce || !inView) return;
    const id = setInterval(() => setTrace((t) => (t + 1) % traces.length), 5200);
    return () => clearInterval(id);
  }, [assembled, reduce, inView]);

  // All unique inter-layer connections used by any trace.
  const links = useMemo(() => {
    const set = new Map<string, { i: number; a: number; b: number }>();
    traces.forEach((t) =>
      t.path.slice(0, -1).forEach((a, i) => {
        const b = t.path[i + 1];
        set.set(`${i}-${a}-${b}`, { i, a, b });
      }),
    );
    return [...set.values()];
  }, []);

  const active = traces[trace];
  const activePts = active.path.map((n, i) => pt(i, layerNodes[i][n]));
  const activeD = activePts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

  const planeDelay = (i: number) => (reduce ? 0 : 0.15 + (layers.length - 1 - i) * 0.16); // foundations first

  return (
    <div ref={ref} className="relative">
      <svg
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        className="h-auto w-full"
        role="img"
        aria-labelledby="stack-title stack-desc"
      >
        <title id="stack-title">Enterprise architecture layers in alignment</title>
        <desc id="stack-desc">
          Seven stacked architecture layers — business strategy, business capabilities, business processes, data and information,
          applications, technology infrastructure, and security and governance — connected so that each strategic objective can be traced
          down to the systems and controls that realize it.
        </desc>
        <defs>
          <linearGradient id="plane-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#173253" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#0b1b30" stopOpacity="0.78" />
          </linearGradient>
          <linearGradient id="plane-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1673bd" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0f2440" stopOpacity="0.85" />
          </linearGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {layers.map((_, i) => (
            <clipPath id={`clip-${i}`} key={i}>
              <polygon points={planePoints(i)} />
            </clipPath>
          ))}
        </defs>

        {/* Draw bottom-up so upper planes sit in front, as in a real stack. */}
        {[...layers.keys()].reverse().map((i) => {
          const y = yOf(i);
          const isActiveLayer = assembled;
          return (
            <g key={i}>
              {/* connections descending from the plane above into this plane */}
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
                        stroke="#7fbaea"
                        strokeOpacity={0.32}
                        strokeWidth={1}
                        initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.7, delay: reduce ? 0 : 1.45 + (i - 1) * 0.09, ease }}
                      />
                    );
                  })}

              <motion.g
                initial={reduce ? false : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: planeDelay(i), ease }}
              >
                <polygon
                  points={planePoints(i)}
                  fill={i === 0 ? "url(#plane-top)" : "url(#plane-fill)"}
                  stroke={i === 0 ? "#3d93d8" : "#3d6a99"}
                  strokeOpacity={i === 0 ? 0.9 : 0.55}
                  strokeWidth={1}
                />
                {/* blueprint grid on each plane */}
                <g clipPath={`url(#clip-${i})`} stroke="#9fb1c7" strokeOpacity={0.09} strokeWidth={0.75}>
                  {[-0.5, 0, 0.5].map((k) => (
                    <g key={k}>
                      <line x1={CX + ((k + 1) * W) / 2} y1={y + ((k - 1) * H) / 2} x2={CX + ((k - 1) * W) / 2} y2={y + ((k + 1) * H) / 2} />
                      <line x1={CX + ((1 - k) * W) / 2} y1={y + ((1 + k) * H) / 2} x2={CX + ((-1 - k) * W) / 2} y2={y + ((k - 1) * H) / 2} />
                    </g>
                  ))}
                </g>
                {/* leader line + label */}
                <line x1={CX + W + 6} y1={y} x2={CX + W + 30} y2={y} stroke="#6f86a3" strokeOpacity={0.6} strokeWidth={1} />
                <text x={CX + W + 38} y={y - 4} className="font-mono" fontSize="10.5" fill="#6f86a3" letterSpacing="1.5">
                  {`L${i}`}
                </text>
                <text
                  x={CX + W + 38}
                  y={y + 12}
                  fontSize="14.5"
                  fontWeight={500}
                  fill={isActiveLayer ? "#e3eff9" : "#c9d5e3"}
                  className="font-display"
                >
                  {layers[i]}
                </text>

                {/* nodes */}
                {layerNodes[i].map((n, k) => {
                  const p = pt(i, n);
                  const on = assembled && active.path[i] === k;
                  return (
                    <g key={k}>
                      <motion.circle
                        cx={p.x}
                        cy={p.y}
                        r={on ? 9 : 0}
                        fill="#5fe1d1"
                        fillOpacity={0.18}
                        animate={{ r: on ? 11 : 0 }}
                        transition={{ duration: 0.5, delay: on && !reduce ? 0.18 * i : 0 }}
                      />
                      <motion.ellipse
                        cx={p.x}
                        cy={p.y}
                        rx={4.2}
                        ry={2.6}
                        initial={reduce ? false : { opacity: 0 }}
                        animate={{
                          opacity: 1,
                          fill: on ? "#5fe1d1" : "#7fbaea",
                        }}
                        transition={{
                          opacity: { duration: 0.4, delay: reduce ? 0 : 1.2 + i * 0.08 },
                          fill: { duration: 0.4, delay: on && !reduce ? 0.18 * i : 0 },
                        }}
                      />
                    </g>
                  );
                })}
              </motion.g>
            </g>
          );
        })}

        {/* active trace: drawn top → bottom, strategy into controls */}
        {assembled && (
          <motion.path
            key={trace}
            d={activeD}
            fill="none"
            stroke="#5fe1d1"
            strokeWidth={1.8}
            strokeLinecap="round"
            filter="url(#glow)"
            initial={reduce ? false : { pathLength: 0, opacity: 0.9 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.3, ease: "easeInOut" }}
          />
        )}

        {/* blueprint annotations */}
        <g className="font-mono" fontSize="9" fill="#6f86a3" letterSpacing="1.4">
          <text x={18} y={24}>EA-F / ENTERPRISE MODEL</text>
          <text x={18} y={VB_H - 14}>VIEW: ISOMETRIC · ALL DOMAINS</text>
        </g>
      </svg>

      {/* Live caption describing the active trace */}
      <div className="mt-2 rounded-lg border border-white/10 bg-ink-900/70 px-4 py-3 backdrop-blur-sm" aria-live="polite">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-signal-400">
          Trace {String(trace + 1).padStart(2, "0")} — {active.name}
        </p>
        <p className="mt-1.5 text-[0.8rem] leading-relaxed text-ink-300">
          {active.path.map((n, i) => (
            <span key={i}>
              <span className={i === 0 ? "text-white" : ""}>{layerNodes[i][n].label}</span>
              {i < active.path.length - 1 && <span className="px-1.5 text-ink-600">→</span>}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
