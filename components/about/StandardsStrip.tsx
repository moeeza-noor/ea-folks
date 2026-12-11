import { standards } from "@/data/company";

/* Standards as a hairline table: name, full title, how we use it. */
export function StandardsStrip() {
  return (
    <ul className="border-t border-hair">
      {standards.map((s) => (
        <li key={s.name} className="grid gap-1 border-b border-hair py-6 sm:grid-cols-[180px_1fr_1.3fr] sm:items-baseline sm:gap-8">
          <p className="font-display text-xl font-semibold tracking-tight">{s.name}</p>
          <p className="text-sm text-mute">{s.full}</p>
          <p className="text-[0.95rem] leading-relaxed text-ink-2">{s.use}</p>
        </li>
      ))}
    </ul>
  );
}
