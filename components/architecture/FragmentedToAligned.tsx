"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/* Twelve components start scattered with tangled links, then settle into four
   aligned layers. Plays once in view; visitors can toggle the two states. */

type Block = { label: string; row: number; col: number; fx: number; fy: number; rot: number };
const rows = ["Business", "Data", "Applications", "Technology"];
const blocks: Block[] = [
  { label: "Onboarding", row: 0, col: 0, fx: 66, fy: 72, rot: -8 },
  { label: "Products", row: 0, col: 1, fx: 22, fy: 30, rot: 6 },
  { label: "Operations", row: 0, col: 2, fx: 82, fy: 18, rot: -5 },
  { label: "Customer", row: 1, col: 0, fx: 36, fy: 86, rot: 7 },
  { label: "Product", row: 1, col: 1, fx: 78, fy: 46, rot: -10 },
  { label: "Operational", row: 1, col: 2, fx: 16, fy: 60, rot: 9 },
  { label: "Channels", row: 2, col: 0, fx: 50, fy: 12, rot: 4 },
  { label: "CRM", row: 2, col: 1, fx: 48, fy: 52, rot: -4 },
  { label: "Core", row: 2, col: 2, fx: 84, fy: 84, rot: 8 },
  { label: "Cloud", row: 3, col: 0, fx: 18, fy: 10, rot: -6 },
  { label: "Integration", row: 3, col: 1, fx: 62, fy: 30, rot: 11 },
  { label: "Data center", row: 3, col: 2, fx: 14, fy: 86, rot: -5 },
];
const COLS = [36, 62, 86];
const ROWS = [16, 39, 62, 85];
const pos = (b: Block, on: boolean) => (on ? { x: COLS[b.col], y: ROWS[b.row], r: 0 } : { x: b.fx, y: b.fy, r: b.rot });
const tangled: [number, number][] = [[0, 8], [1, 11], [2, 5], [3, 6], [4, 9], [7, 10], [0, 4], [6, 11], [2, 3], [5, 8], [1, 7], [9, 10]];
const clean: [number, number][] = [[0, 3], [3, 6], [6, 9], [1, 4], [4, 7], [7, 10], [2, 5], [5, 8], [8, 11]];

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
    const t = setTimeout(() => setAligned(true), 1200);
    return () => clearTimeout(t);
  }, [inView, touched, reduce]);

  const links = aligned ? clean : tangled;

  return (
    <div ref={ref} className="card relative overflow-hidden p-4 sm:p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-mute" aria-live="polite">
          {aligned ? "Aligned" : "Fragmented"}
        </p>
        <div role="group" aria-label="Landscape state" className="inline-flex rounded-full bg-white p-1 text-sm shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
          {[
            { v: false, l: "Before" },
            { v: true, l: "After" },
          ].map((o) => (
            <button
              key={o.l}
              type="button"
              aria-pressed={aligned === o.v}
              onClick={() => (setTouched(true), setAligned(o.v))}
              className={`rounded-full px-4 py-1.5 transition-colors ${aligned === o.v ? "bg-ink text-white" : "text-mute hover:text-ink"}`}
            >
              {o.l}
            </button>
          ))}
        </div>
      </div>

      <div
        className="relative mt-4 aspect-[5/4] w-full"
        role="img"
        aria-label={aligned ? "Components arranged in four aligned layers with clean connections." : "Components scattered with tangled point-to-point connections."}
      >
        {rows.map((r, i) => (
          <motion.span
            key={r}
            aria-hidden
            className="absolute left-0 -translate-y-1/2 text-xs text-mute sm:text-sm"
            style={{ top: `${ROWS[i]}%` }}
            animate={{ opacity: aligned ? 1 : 0 }}
            transition={{ duration: reduce ? 0 : 0.5, delay: aligned && !reduce ? 0.8 : 0 }}
          >
            {r}
          </motion.span>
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
                transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : aligned ? 0.9 + i * 0.03 : 0 }}
                stroke={aligned ? "#1a6fe0" : "#b8bcc6"}
                strokeOpacity={aligned ? 0.5 : 0.8}
                strokeWidth={1.25}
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
              className="absolute flex w-[22%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-white px-1 py-2.5 text-center text-[0.66rem] font-medium text-ink shadow-[0_1px_3px_rgba(10,20,40,0.08),0_6px_16px_-8px_rgba(10,20,40,0.15)] sm:py-3 sm:text-[0.8rem]"
              initial={false}
              animate={{ left: `${p.x}%`, top: `${p.y}%`, rotate: p.r }}
              transition={{ duration: reduce ? 0 : 1.2, ease: [0.16, 1, 0.3, 1], delay: reduce ? 0 : i * 0.02 }}
            >
              {b.label}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
