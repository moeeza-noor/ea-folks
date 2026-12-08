"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/* A fragmented landscape (scattered systems, tangled point-to-point links)
   that resolves into an aligned, layered architecture. Plays once when it
   enters the viewport; visitors can toggle between the two states. */

type Block = { label: string; row: number; col: number; fx: number; fy: number; rot: number };

const rows = ["Business", "Data", "Applications", "Technology"];

const blocks: Block[] = [
  { label: "Customer onboarding", row: 0, col: 0, fx: 66, fy: 72, rot: -7 },
  { label: "Product management", row: 0, col: 1, fx: 22, fy: 30, rot: 5 },
  { label: "Service operations", row: 0, col: 2, fx: 80, fy: 18, rot: -4 },
  { label: "Customer data", row: 1, col: 0, fx: 38, fy: 86, rot: 6 },
  { label: "Product data", row: 1, col: 1, fx: 78, fy: 46, rot: -9 },
  { label: "Operational data", row: 1, col: 2, fx: 16, fy: 60, rot: 8 },
  { label: "Digital channels", row: 2, col: 0, fx: 50, fy: 12, rot: 4 },
  { label: "CRM", row: 2, col: 1, fx: 48, fy: 50, rot: -3 },
  { label: "Core platform", row: 2, col: 2, fx: 84, fy: 84, rot: 7 },
  { label: "Cloud", row: 3, col: 0, fx: 20, fy: 9, rot: -6 },
  { label: "Integration", row: 3, col: 1, fx: 60, fy: 31, rot: 10 },
  { label: "Data center", row: 3, col: 2, fx: 14, fy: 86, rot: -5 },
];

const COLS = [34, 60, 86];
const ROWS = [14, 38, 62, 86];

const pos = (b: Block, aligned: boolean) => (aligned ? { x: COLS[b.col], y: ROWS[b.row], r: 0 } : { x: b.fx, y: b.fy, r: b.rot });

// Tangled point-to-point links in the fragmented state; clean vertical alignment once aligned.
const tangled: [number, number][] = [
  [0, 8], [1, 11], [2, 5], [3, 6], [4, 9], [7, 10], [0, 4], [6, 11], [2, 3], [5, 8], [1, 7], [9, 10],
];
const alignedLinks: [number, number][] = [
  [0, 3], [3, 6], [6, 9], [1, 4], [4, 7], [7, 10], [2, 5], [5, 8], [8, 11], [6, 10], [8, 10], [3, 7],
];

const ease = [0.22, 1, 0.36, 1] as const;

export function FragmentedToAligned() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [aligned, setAligned] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (reduce) setAligned(true);
  }, [reduce]);

  useEffect(() => {
    if (!inView || touched || reduce) return;
    const t = setTimeout(() => setAligned(true), 1400);
    return () => clearTimeout(t);
  }, [inView, touched, reduce]);

  const links = aligned ? alignedLinks : tangled;
  const transition = { duration: reduce ? 0 : 1.2, ease };

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow text-ink-400" aria-live="polite">
          State: <span className={aligned ? "text-brand-600" : "text-amber-600"}>{aligned ? "Aligned architecture" : "Fragmented landscape"}</span>
        </p>
        <div role="group" aria-label="Landscape state" className="inline-flex rounded-full border border-line bg-white p-1 text-sm">
          {[
            { v: false, l: "Fragmented" },
            { v: true, l: "Aligned" },
          ].map((o) => (
            <button
              key={o.l}
              type="button"
              aria-pressed={aligned === o.v}
              onClick={() => {
                setTouched(true);
                setAligned(o.v);
              }}
              className={`rounded-full px-3.5 py-1.5 transition-colors ${aligned === o.v ? "bg-ink-900 text-white" : "text-slate hover:text-ink-900"}`}
            >
              {o.l}
            </button>
          ))}
        </div>
      </div>

      <div
        className="paper-grid relative mt-4 aspect-[5/4] w-full overflow-hidden rounded-2xl border border-line bg-white"
        role="img"
        aria-label={
          aligned
            ? "Twelve enterprise components arranged in four aligned layers — business, data, applications and technology — with clean connections between them."
            : "Twelve enterprise components scattered at random with tangled point-to-point connections, illustrating a fragmented landscape."
        }
      >
        {/* layer bands (aligned state) */}
        {rows.map((r, i) => (
          <motion.div
            key={r}
            aria-hidden
            className="absolute left-0 right-0 flex items-start border-t border-dashed border-brand-600/15 pl-3 pt-1.5 sm:pl-4"
            style={{ top: `${ROWS[i] - 12}%`, height: "24%" }}
            animate={{ opacity: aligned ? 1 : 0 }}
            transition={{ duration: reduce ? 0 : 0.6, delay: aligned && !reduce ? 0.7 : 0 }}
          >
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-brand-600 sm:text-[0.66rem]">
              <span className="text-ink-400">L{i + 1} </span>
              {r}
            </span>
          </motion.div>
        ))}

        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {links.map(([a, b], i) => {
            const pa = pos(blocks[a], aligned);
            const pb = pos(blocks[b], aligned);
            return (
              <motion.line
                key={`${aligned}-${i}`}
                initial={{ x1: pa.x, y1: pa.y, x2: pb.x, y2: pb.y, opacity: 0 }}
                animate={{ x1: pa.x, y1: pa.y, x2: pb.x, y2: pb.y, opacity: 1 }}
                transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : aligned ? 0.9 + i * 0.03 : i * 0.02 }}
                stroke={aligned ? "#055c9d" : "#e8b25f"}
                strokeOpacity={aligned ? 0.45 : 0.75}
                strokeWidth={1.25}
                strokeDasharray={aligned ? undefined : "3 3"}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        {blocks.map((b, i) => {
          const p = pos(b, aligned);
          return (
            <motion.div
              key={b.label}
              aria-hidden
              className={`absolute flex w-[24%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md border px-1.5 py-2 text-center text-[0.6rem] font-medium leading-tight shadow-sm sm:py-2.5 sm:text-[0.72rem] ${
                aligned ? "border-brand-600/30 bg-white text-ink-900" : "border-amber-400/60 bg-[#fffaf1] text-ink-800"
              }`}
              initial={false}
              animate={{ left: `${p.x}%`, top: `${p.y}%`, rotate: p.r }}
              transition={{ ...transition, delay: reduce ? 0 : i * 0.025 }}
            >
              {b.label}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
