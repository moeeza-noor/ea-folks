import { standards } from "@/data/company";

export function StandardsStrip() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {standards.map((s) => (
        <li key={s.name} className="card p-6">
          <p className="font-display text-2xl font-semibold tracking-tight">{s.name}</p>
          <p className="mt-1 text-sm text-mute">{s.full}</p>
          <p className="mt-6 text-[0.95rem] leading-relaxed text-ink-2">{s.use}</p>
        </li>
      ))}
    </ul>
  );
}
