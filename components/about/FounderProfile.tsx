import Image from "next/image";
import { founder } from "@/data/company";
import { site } from "@/lib/site";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";

/* Compact: portrait, name and a one-line summary, then three figures in a
   hairline row. Detailed adds bio, career and credentials. */
export function FounderProfile({ detailed = false }: { detailed?: boolean }) {
  return (
    <div>
      <div className="grid gap-10 border-t border-hair pt-10 lg:grid-cols-[280px_1fr] lg:gap-16">
        <div className="flex items-center gap-5 lg:flex-col lg:items-start">
          <Image
            src={site.founder.portrait}
            alt="Assad Saeed, Founder and Chief Enterprise Architect of EA-Folks"
            width={160}
            height={160}
            className="h-24 w-24 rounded-full object-cover grayscale-[15%] sm:h-32 sm:w-32"
          />
          <div>
            <p className="font-display text-xl font-semibold tracking-tight">{founder.name}</p>
            <p className="mt-1 text-sm text-mute">{founder.role}</p>
            <a href={site.founder.linkedin} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-brand">
              <LinkedInIcon className="h-3.5 w-3.5" /> LinkedIn profile
            </a>
          </div>
        </div>
        <div>
          <p className="max-w-3xl font-display text-[1.7rem] font-medium leading-[1.2] tracking-[-0.025em] sm:text-[2.2rem]">{founder.summary}</p>
          <dl className="mt-10 grid border-t border-hair sm:grid-cols-3">
            {founder.highlights.map((h, i) => (
              <div key={h.label} className={`py-6 sm:pr-6 ${i > 0 ? "border-t border-hair sm:border-l sm:border-t-0 sm:pl-6" : ""}`}>
                <dt className="sr-only">{h.label}</dt>
                <dd>
                  <span className="block font-display text-5xl font-semibold tracking-tight text-brand">{h.value}</span>
                  <span className="mt-2 block text-[0.95rem] leading-snug text-mute">{h.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {detailed && (
        <div className="mt-20 grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed text-ink-2">
            {founder.bio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div>
            <p className="font-medium">Career</p>
            <ol className="mt-4 divide-y divide-hair">
              {founder.career.map((c) => (
                <li key={c.org} className="flex items-baseline justify-between gap-4 py-3">
                  <span>
                    <span className="block text-ink">{c.org}</span>
                    <span className="block text-sm text-mute">{c.role}</span>
                  </span>
                  <span className="shrink-0 text-sm tabular-nums text-mute">{c.period}</span>
                </li>
              ))}
            </ol>
            <p className="mt-10 font-medium">Credentials</p>
            <ul className="mt-4 space-y-2 text-ink-2">
              {founder.credentials.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
