"use client";

import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { perspectives } from "@/data/messaging";

/* A slow, single-row band of short statements about Enterprise Architecture.
   The list is rendered twice for a seamless loop; the copy is hidden from
   assistive tech. Hover, focus or the pause button stop it. Reduced motion
   gets a static, horizontally scrollable row instead. */
export function PerspectiveMarquee() {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);

  const row = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className="flex shrink-0 items-center">
      {perspectives.map((p) => (
        <li key={p} className="flex items-center">
          <span className="whitespace-nowrap px-8 font-display text-[1.6rem] font-medium tracking-[-0.025em] text-ink sm:px-12 sm:text-[2.1rem]">{p}</span>
          <span aria-hidden className="block h-2 w-2 shrink-0 rotate-45 bg-accent" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Perspectives on Enterprise Architecture" className="relative border-y border-hair bg-white py-10 sm:py-14">
      {reduce ? (
        <div className="overflow-x-auto">{row(false)}</div>
      ) : (
        <div
          className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <div className="marquee-track flex w-max" data-paused={paused || hover} style={{ ["--marquee-duration" as string]: "90s" }}>
            {row(false)}
            {row(true)}
          </div>
        </div>
      )}
      {!reduce && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Resume scrolling statements" : "Pause scrolling statements"}
          className="absolute bottom-3 right-4 grid h-8 w-8 place-items-center rounded-lg text-mute transition-colors hover:bg-mist hover:text-ink sm:right-6"
        >
          {paused ? <Play aria-hidden className="h-3.5 w-3.5" /> : <Pause aria-hidden className="h-3.5 w-3.5" />}
        </button>
      )}
    </section>
  );
}
