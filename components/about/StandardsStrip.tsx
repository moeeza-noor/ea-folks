import { standards } from "@/data/company";

export function StandardsStrip({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ul className={`grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-5 ${dark ? "border-white/10 bg-white/10" : "border-line bg-line"}`}>
      {standards.map((s) => (
        <li key={s.name} className={`p-5 ${dark ? "bg-ink-900" : "bg-white"}`}>
          <p className={`font-display text-xl font-semibold ${dark ? "text-white" : "text-ink-900"}`}>{s.name}</p>
          <p className={`mt-1 font-mono text-[0.62rem] uppercase leading-snug tracking-[0.1em] ${dark ? "text-ink-400" : "text-ink-400"}`}>{s.full}</p>
          <p className={`mt-3 text-sm leading-snug ${dark ? "text-ink-300" : "text-slate"}`}>{s.use}</p>
        </li>
      ))}
    </ul>
  );
}
