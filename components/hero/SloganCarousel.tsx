"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { slogans } from "@/data/messaging";

const SLIDE_MS = 6500;

/* Rotating hero slogans.
   • Advances when the active indicator's fill animation ends, so hover,
     keyboard focus and the pause button all pause it the same way.
   • All slides share one grid cell, so the block never changes height.
   • Reduced motion: no auto-rotation and no word animation; indicators still work. */
export function SloganCarousel() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const paused = hovered || focused || userPaused;
  const auto = !reduce;

  const next = () => setIndex((i) => (i + 1) % slogans.length);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="EA-Folks in a sentence"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setFocused(false)}
    >
      <div className="grid" aria-live={auto && !paused ? "off" : "polite"}>
        {slogans.map((s, i) => {
          const on = i === index;
          return (
            <div
              key={s.text}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slogans.length}`}
              aria-hidden={!on}
              className={`col-start-1 row-start-1 transition-opacity duration-500 ${on ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sky">{s.theme}</p>
              <p className="mt-5 font-display text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-[3.4rem] lg:text-[3.9rem]">
                {on && !reduce
                  ? s.text.split(" ").map((w, wi) => [
                      <motion.span
                        key={`${index}-${wi}`}
                        className="inline-block"
                        initial={{ opacity: 0, y: "0.35em", filter: "blur(6px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.7, delay: 0.05 * wi, ease: [0.16, 1, 0.3, 1] }}
                      >
                        {w}
                      </motion.span>,
                      " ",
                    ])
                  : s.text}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex items-center gap-4">
        <ol className="flex flex-1 gap-1.5" aria-label="Choose a slogan">
          {slogans.map((s, i) => (
            <li key={s.text} className="flex-1">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show slogan ${i + 1}: ${s.text}`}
                aria-current={i === index ? "true" : undefined}
                className="group block w-full py-3"
              >
                <span className="relative block h-[2px] overflow-hidden bg-white/15 transition-colors group-hover:bg-white/30">
                  {i < index && <span className="absolute inset-0 bg-white/60" />}
                  {i === index &&
                    (auto ? (
                      <span
                        key={index}
                        data-paused={paused}
                        onAnimationEnd={next}
                        style={{ ["--slide-ms" as string]: `${SLIDE_MS}ms` }}
                        className="progress-fill absolute inset-0 bg-white"
                      />
                    ) : (
                      <span className="absolute inset-0 bg-white" />
                    ))}
                </span>
              </button>
            </li>
          ))}
        </ol>
        {auto && (
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-label={userPaused ? "Resume slogan rotation" : "Pause slogan rotation"}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/15 text-white/80 transition-colors hover:border-white/40 hover:text-white"
          >
            {userPaused ? <Play aria-hidden className="h-3.5 w-3.5" /> : <Pause aria-hidden className="h-3.5 w-3.5" />}
          </button>
        )}
      </div>
    </div>
  );
}
