"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ServiceVisual as V } from "@/data/services";

/* A small, purpose-drawn architecture diagram for each service. Line-art on
   dark; elements draw in when the service is selected. */

const C = { line: "#3d6a99", soft: "#7fbaea", brand: "#3d93d8", signal: "#5fe1d1", amber: "#e8b25f", text: "#9fb1c7" };

export function ServiceVisual({ kind, tone = "dark" }: { kind: V; tone?: "dark" | "light" }) {
  const reduce = useReducedMotion();
  const draw = (i = 0) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration: 0.8, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as const },
        };
  const pop = (i = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, scale: 0.85 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.45, delay: 0.25 + 0.05 * i },
        };
  const text = tone === "dark" ? C.text : "#4a5463";
  const label = (x: number, y: number, s: string, anchor: "start" | "middle" | "end" = "middle") => (
    <text x={x} y={y} textAnchor={anchor} fontSize="9" fill={text} className="font-mono" letterSpacing="0.8">
      {s}
    </text>
  );

  return (
    <svg viewBox="0 0 320 190" className="h-auto w-full" aria-hidden>
      {kind === "strategy" && (
        <g fill="none">
          {[62, 44, 26].map((r, i) => (
            <motion.circle key={r} cx={240} cy={78} r={r} stroke={C.line} strokeDasharray="2 4" {...draw(i)} />
          ))}
          <motion.circle cx={240} cy={78} r={6} fill={C.signal} {...pop(3)} />
          {label(240, 158, "TARGET STATE")}
          <motion.path d="M30 160 C 90 150, 140 124, 232 82" stroke={C.signal} strokeWidth={1.6} {...draw(2)} />
          {[
            [30, 160, "VISION"],
            [92, 146, "PRINCIPLES"],
            [158, 112, "MATURITY"],
          ].map(([x, y, s], i) => (
            <motion.g key={s as string} {...pop(i)}>
              <circle cx={x as number} cy={y as number} r={4} fill={C.brand} />
              {label(x as number, (y as number) - 10, s as string)}
            </motion.g>
          ))}
          {label(18, 22, "STRATEGY → ARCHITECTURE", "start")}
        </g>
      )}

      {kind === "practice" && (
        <g fill="none">
          {[
            [160, 30, "EA BOARD"],
            [60, 150, "DOMAIN ARCHITECTS"],
            [260, 150, "PROJECTS"],
            [160, 165, "REPOSITORY"],
          ].map(([x, y], i) => (
            <motion.line key={i} x1={160} y1={92} x2={x as number} y2={(y as number) - 4} stroke={C.line} {...draw(i)} />
          ))}
          <motion.g {...pop(0)}>
            <rect x={120} y={74} width={80} height={36} rx={6} fill="#0f2440" stroke={C.signal} />
            <text x={160} y={96} textAnchor="middle" fontSize="11" fill="#fff" fontWeight={600}>
              EA Practice
            </text>
          </motion.g>
          {[
            [160, 30, "ARCHITECTURE BOARD"],
            [60, 150, "DOMAIN ARCHITECTS"],
            [260, 150, "PROJECTS & VENDORS"],
            [160, 172, "REPOSITORY"],
          ].map(([x, y, s], i) => (
            <motion.g key={s as string} {...pop(i + 1)}>
              <rect x={(x as number) - 52} y={(y as number) - 16} width={104} height={24} rx={4} fill="#0b1b30" stroke={C.brand} strokeOpacity={0.6} />
              {label(x as number, (y as number) - 1, s as string)}
            </motion.g>
          ))}
        </g>
      )}

      {kind === "assessment" && (
        <g>
          {label(18, 20, "CAPABILITY HEAT MAP — AS-IS", "start")}
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 7 }).map((__, c) => {
              const v = (r * 7 + c * 3) % 5;
              const fill = v === 0 ? C.amber : v === 1 ? "#a86a14" : v === 2 ? C.brand : v === 3 ? "#24466e" : "#173253";
              return (
                <motion.rect
                  key={`${r}-${c}`}
                  x={18 + c * 42}
                  y={34 + r * 34}
                  width={38}
                  height={28}
                  rx={3}
                  fill={fill}
                  fillOpacity={v <= 1 ? 0.85 : 0.7}
                  {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.02 * (r * 7 + c) } })}
                />
              );
            }),
          )}
          <g>
            <rect x={18} y={176} width={8} height={8} fill={C.amber} />
            {label(30, 183, "GAP / RISK", "start")}
            <rect x={100} y={176} width={8} height={8} fill={C.brand} />
            {label(112, 183, "ADEQUATE", "start")}
          </g>
        </g>
      )}

      {kind === "roadmap" && (
        <g fill="none">
          {label(30, 18, "AS-IS")}
          {label(120, 18, "TRANSITION 1")}
          {label(210, 18, "TRANSITION 2")}
          {label(292, 18, "TO-BE")}
          {[30, 120, 210, 292].map((x, i) => (
            <motion.line key={x} x1={x} y1={26} x2={x} y2={180} stroke={C.line} strokeDasharray="2 4" {...draw(i)} />
          ))}
          {[
            [34, 110, 44, C.brand],
            [80, 200, 76, C.brand],
            [124, 288, 108, C.signal],
            [60, 170, 140, C.brand],
            [180, 288, 164, C.signal],
          ].map(([x1, x2, y, col], i) => (
            <motion.rect
              key={i}
              x={x1 as number}
              y={(y as number) - 8}
              height={14}
              rx={7}
              fill={col as string}
              fillOpacity={0.85}
              {...(reduce
                ? { width: (x2 as number) - (x1 as number) }
                : { initial: { width: 0 }, animate: { width: (x2 as number) - (x1 as number) }, transition: { duration: 0.7, delay: 0.1 * i } })}
            />
          ))}
          <motion.path d="M110 44 L 124 76 M200 76 L 210 108 M170 140 L 180 164" stroke={C.amber} strokeDasharray="2 2" {...draw(4)} />
        </g>
      )}

      {kind === "portfolio" && (
        <g fill="none">
          <motion.path d="M40 20 V170 H300" stroke={C.soft} {...draw(0)} />
          <motion.path d="M170 20 V170 M40 95 H300" stroke={C.line} strokeDasharray="2 4" {...draw(1)} />
          {label(105, 40, "MIGRATE")}
          {label(235, 40, "INVEST")}
          {label(105, 160, "ELIMINATE")}
          {label(235, 160, "TOLERATE")}
          <text x={16} y={100} fontSize="9" fill={text} className="font-mono" transform="rotate(-90 16 100)" textAnchor="middle">
            BUSINESS VALUE
          </text>
          {label(170, 186, "TECHNICAL FIT")}
          {[
            [80, 70, C.amber], [120, 60, C.amber], [210, 55, C.signal], [250, 75, C.signal], [270, 50, C.signal],
            [70, 130, "#a86a14"], [100, 145, "#a86a14"], [140, 120, "#a86a14"], [220, 130, C.brand], [260, 115, C.brand], [200, 150, C.brand],
          ].map(([x, y, col], i) => (
            <motion.circle key={i} cx={x as number} cy={y as number} r={5} fill={col as string} {...pop(i)} />
          ))}
        </g>
      )}

      {kind === "advisory" && (
        <g>
          {label(18, 20, "OPTIONS ANALYSIS", "start")}
          {["OPTION A", "OPTION B", "OPTION C"].map((o, i) => {
            const x = 30 + i * 95;
            const chosen = i === 1;
            return (
              <motion.g key={o} {...pop(i)}>
                <rect x={x} y={34} width={80} height={140} rx={6} fill="#0b1b30" stroke={chosen ? C.signal : C.line} strokeWidth={chosen ? 1.5 : 1} />
                {label(x + 40, 52, o)}
                {[0.55, 0.8, 0.4, 0.7].map((v0, k) => {
                  const v = chosen ? Math.min(0.95, v0 + 0.2) : v0 - (i === 2 ? 0.1 : 0);
                  return (
                    <g key={k}>
                      <rect x={x + 10} y={66 + k * 24} width={60} height={6} rx={3} fill="#173253" />
                      <motion.rect
                        x={x + 10}
                        y={66 + k * 24}
                        height={6}
                        rx={3}
                        fill={chosen ? C.signal : C.brand}
                        {...(reduce ? { width: 60 * v } : { initial: { width: 0 }, animate: { width: 60 * v }, transition: { duration: 0.6, delay: 0.2 + k * 0.08 } })}
                      />
                    </g>
                  );
                })}
                {chosen && label(x + 40, 166, "RECOMMENDED")}
              </motion.g>
            );
          })}
        </g>
      )}

      {kind === "governance" && (
        <g fill="none">
          {[
            [20, 78, "DESIGN"],
            [222, 40, "APPROVE"],
            [222, 118, "REVISE"],
          ].map(([x, y, s], i) => (
            <motion.g key={s as string} {...pop(i)}>
              <rect x={x as number} y={y as number} width={78} height={30} rx={5} fill="#0b1b30" stroke={i === 1 ? C.signal : C.brand} strokeOpacity={0.8} />
              {label((x as number) + 39, (y as number) + 19, s as string)}
            </motion.g>
          ))}
          <motion.g {...pop(1)}>
            <path d="M150 63 L180 93 L150 123 L120 93 Z" fill="#0f2440" stroke={C.signal} />
            {label(150, 96, "ARB")}
          </motion.g>
          <motion.path d="M98 93 H120 M180 93 C 200 93, 200 55, 222 55 M180 93 C 200 93, 200 133, 222 133" stroke={C.soft} {...draw(2)} />
          <motion.path d="M261 148 C 261 176, 59 176, 59 108" stroke={C.amber} strokeDasharray="3 3" {...draw(3)} />
          <motion.g {...pop(4)}>
            <rect x={232} y={4} width={64} height={22} rx={3} fill="none" stroke={C.line} strokeDasharray="2 3" />
            {label(264, 18, "ADR LOG")}
          </motion.g>
          <motion.path d="M261 40 V26" stroke={C.line} {...draw(5)} />
        </g>
      )}
    </svg>
  );
}
