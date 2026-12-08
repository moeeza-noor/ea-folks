"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { IndustryId } from "@/data/industries";

/* Reference-architecture sketches for each sector (light tone). */
const K = { ink: "#0f2440", line: "#9fb1c7", brand: "#055c9d", brandSoft: "#e3eff9", signal: "#0b7a70", text: "#4a5463" };

function Box({ x, y, w, h, label, strong, i = 0 }: { x: number; y: number; w: number; h: number; label: string; strong?: boolean; i?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.g
      {...(reduce ? {} : { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.04 * i, duration: 0.4 } })}
    >
      <rect x={x} y={y} width={w} height={h} rx={5} fill={strong ? K.brand : "#fff"} stroke={strong ? K.brand : K.line} />
      <text x={x + w / 2} y={y + h / 2 + 3.5} textAnchor="middle" fontSize="10" fontWeight={500} fill={strong ? "#fff" : K.ink}>
        {label}
      </text>
    </motion.g>
  );
}

function Tag({ x, y, s, anchor = "start" }: { x: number; y: number; s: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fontSize="8.5" fill={K.text} letterSpacing="1.2" textAnchor={anchor} className="font-mono">
      {s}
    </text>
  );
}

export function IndustryVisual({ id }: { id: IndustryId }) {
  const reduce = useReducedMotion();
  const draw = (i = 0) =>
    reduce ? {} : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 0.9, delay: 0.2 + 0.05 * i } };

  return (
    <svg viewBox="0 0 400 300" className="h-auto w-full" role="img" aria-label={`Illustrative reference architecture sketch for ${id}`}>
      {id === "banking" && (
        <g>
          <Tag x={14} y={20} s="CHANNELS" />
          {["Mobile", "Internet", "Branch", "Agent / ATM"].map((l, i) => (
            <Box key={l} x={14 + i * 95} y={28} w={86} h={28} label={l} i={i} />
          ))}
          <motion.rect x={14} y={82} width={371} height={26} rx={13} fill={K.brandSoft} stroke={K.brand} strokeOpacity={0.5} {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 } })} />
          <text x={200} y={99} textAnchor="middle" fontSize="10" fill={K.brand} fontWeight={600}>
            API &amp; integration layer
          </text>
          {[57, 152, 247, 342].map((x, i) => (
            <motion.path key={x} d={`M${x} 56 V82`} stroke={K.line} fill="none" {...draw(i)} />
          ))}
          <Box x={140} y={134} w={120} h={44} label="Core banking" strong i={5} />
          <motion.path d="M200 108 V134" stroke={K.brand} fill="none" strokeWidth={1.5} {...draw(5)} />
          <Tag x={14} y={210} s="SURROUNDING SYSTEMS" />
          {["Payments", "Cards", "Treasury", "CRM"].map((l, i) => (
            <Box key={l} x={14 + i * 95} y={218} w={86} h={28} label={l} i={6 + i} />
          ))}
          {[57, 152, 247, 342].map((x, i) => (
            <motion.path key={x} d={`M${x} 218 C ${x} 196, 200 200, 200 178`} stroke={K.line} fill="none" {...draw(6 + i)} />
          ))}
          <motion.rect x={14} y={262} width={371} height={24} rx={4} fill="none" stroke={K.signal} strokeDasharray="3 3" {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.6 } })} />
          <text x={200} y={278} textAnchor="middle" fontSize="9.5" fill={K.signal} className="font-mono" letterSpacing="1">
            SECURITY · IDENTITY · REGULATORY REPORTING
          </text>
        </g>
      )}

      {id === "telecom" && (
        <g>
          {[
            { y: 16, t: "CUSTOMER & CHANNELS", items: ["Self-care", "Retail", "Contact center"] },
            { y: 84, t: "BSS", items: ["Catalog", "CRM", "Order mgmt", "Billing"] },
            { y: 152, t: "OSS", items: ["Inventory", "Provisioning", "Assurance"] },
            { y: 220, t: "NETWORK", items: ["Access / RAN", "Core", "Transport"] },
          ].map((band, b) => (
            <g key={band.t}>
              <rect x={10} y={band.y} width={380} height={58} rx={6} fill={b === 1 || b === 2 ? K.brandSoft : "#f6f5f1"} stroke={K.line} strokeOpacity={0.6} />
              <Tag x={20} y={band.y + 14} s={band.t} />
              {band.items.map((l, i) => {
                const w = (360 - (band.items.length - 1) * 8) / band.items.length;
                return <Box key={l} x={20 + i * (w + 8)} y={band.y + 22} w={w} h={28} label={l} i={b * 4 + i} strong={band.t === "BSS" && l === "Order mgmt"} />;
              })}
            </g>
          ))}
          <motion.path d="M200 74 V106 M200 142 V174 M200 210 V242" stroke={K.brand} strokeWidth={1.5} fill="none" strokeDasharray="3 3" {...draw(2)} />
        </g>
      )}

      {id === "csp" && (
        <g>
          {(() => {
            const steps = ["Order", "Design", "Provision", "Activate", "Assure", "Bill"];
            const cx = 200,
              cy = 150,
              r = 105;
            return (
              <>
                <motion.circle cx={cx} cy={cy} r={r} fill="none" stroke={K.line} strokeDasharray="3 5" {...draw(0)} />
                <motion.circle cx={cx} cy={cy} r={r} fill="none" stroke={K.brand} strokeWidth={1.6} {...(reduce ? {} : { initial: { pathLength: 0 }, animate: { pathLength: 0.82 }, transition: { duration: 1.6, delay: 0.3 } })} transform={`rotate(-90 ${cx} ${cy})`} />
                <circle cx={cx} cy={cy} r={48} fill={K.brandSoft} stroke={K.brand} strokeOpacity={0.4} />
                <text x={cx} y={cy - 4} textAnchor="middle" fontSize="11" fontWeight={600} fill={K.ink}>
                  Service &amp;
                </text>
                <text x={cx} y={cy + 10} textAnchor="middle" fontSize="11" fontWeight={600} fill={K.ink}>
                  customer data
                </text>
                {steps.map((s, i) => {
                  const a = (i / steps.length) * Math.PI * 2 - Math.PI / 2;
                  const x = cx + Math.cos(a) * r;
                  const y = cy + Math.sin(a) * r;
                  return <Box key={s} x={x - 38} y={y - 14} w={76} h={28} label={s} strong={i === 0} i={i} />;
                })}
                <Tag x={14} y={20} s="ORDER-TO-ACTIVATE · TROUBLE-TO-RESOLVE" />
              </>
            );
          })()}
        </g>
      )}

      {id === "government" && (
        <g>
          <Box x={150} y={14} w={100} h={30} label="Citizens & business" i={0} />
          <motion.path d="M200 44 V70" stroke={K.brand} fill="none" strokeWidth={1.5} {...draw(0)} />
          <Box x={110} y={70} w={180} h={30} label="Digital public services portal" i={1} />
          <motion.rect x={40} y={126} width={320} height={44} rx={22} fill={K.brand} {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.2 } })} />
          <text x={200} y={145} textAnchor="middle" fontSize="11" fontWeight={600} fill="#fff">
            Interoperability &amp; shared platforms
          </text>
          <text x={200} y={160} textAnchor="middle" fontSize="8.5" fill="#c9d5e3" className="font-mono" letterSpacing="1">
            IDENTITY · PAYMENTS · DATA EXCHANGE
          </text>
          <motion.path d="M200 100 V126" stroke={K.brand} fill="none" strokeWidth={1.5} {...draw(1)} />
          {["Ministry A", "Ministry B", "Agency C", "Department D"].map((l, i) => {
            const x = 14 + i * 95;
            return (
              <g key={l}>
                <motion.path d={`M${x + 43} 210 C ${x + 43} 190, 200 190, 200 170`} stroke={K.line} fill="none" {...draw(2 + i)} />
                <Box x={x} y={210} w={86} h={30} label={l} i={3 + i} />
              </g>
            );
          })}
          <motion.rect x={14} y={258} width={371} height={26} rx={4} fill="none" stroke={K.signal} strokeDasharray="3 3" {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.6 } })} />
          <text x={200} y={275} textAnchor="middle" fontSize="9.5" fill={K.signal} className="font-mono" letterSpacing="1">
            DATA GOVERNANCE · STANDARDS · SECURITY
          </text>
        </g>
      )}
    </svg>
  );
}
