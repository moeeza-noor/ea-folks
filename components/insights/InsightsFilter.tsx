"use client";

import { Children, isValidElement, useState, type ReactElement, type ReactNode } from "react";

/* Category filter for the insights list. Children carry data-category. */
export function InsightsFilter({ categories, children }: { categories: string[]; children: ReactNode }) {
  const [cat, setCat] = useState<string>("All");
  const items = Children.toArray(children).filter(isValidElement) as ReactElement<{ "data-category": string }>[];
  const present = new Set(items.map((c) => c.props["data-category"]));
  const visible = items.filter((c) => cat === "All" || c.props["data-category"] === cat);

  return (
    <div>
      <div role="group" aria-label="Filter by category" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
        {["All", ...categories].map((c) => {
          const disabled = c !== "All" && !present.has(c);
          return (
            <button
              key={c}
              type="button"
              disabled={disabled}
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`shrink-0 rounded-lg px-4 py-2 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                cat === c ? "bg-ink text-white" : "text-mute hover:bg-mist hover:text-ink"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length} article{visible.length === 1 ? "" : "s"} shown
      </p>
      <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">{visible}</div>
    </div>
  );
}
