"use client";

import { useEffect, useState } from "react";
import { services } from "@/data/services";

/* Section index for the services page: a sticky list on wide screens and a
   scrollable row on small ones. The service currently in view is highlighted. */
export function ServiceIndex() {
  const [active, setActive] = useState(services[0].id);

  useEffect(() => {
    const els = services.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="Services on this page" className="sticky top-16 z-10 -mx-6 border-b border-hair bg-white px-6 sm:-mx-10 sm:px-10 lg:static lg:mx-0 lg:border-b-0 lg:px-0">
      <ol className="flex gap-1 overflow-x-auto py-3 lg:sticky lg:top-28 lg:block lg:space-y-0.5 lg:overflow-visible lg:py-20">
        {services.map((s) => {
          const on = s.id === active;
          return (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                aria-current={on ? "true" : undefined}
                className={`flex items-baseline gap-3 rounded-lg px-3 py-2 text-sm transition-colors lg:border-l-2 lg:rounded-none lg:px-4 ${
                  on ? "bg-mist text-ink lg:border-brand lg:bg-transparent" : "text-mute hover:text-ink lg:border-transparent"
                }`}
              >
                <span className="hidden tabular-nums text-xs lg:inline">{s.number}</span>
                {s.short}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
