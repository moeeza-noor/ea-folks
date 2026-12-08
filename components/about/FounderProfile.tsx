import Image from "next/image";
import { founder } from "@/data/company";
import { site } from "@/lib/site";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";

/* Compact: portrait, quote and three figures. Detailed adds bio, career and credentials. */
export function FounderProfile({ detailed = false }: { detailed?: boolean }) {
  return (
    <div>
      <div className="card grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-[auto_1fr] lg:gap-14">
        <Image
          src={site.founder.portrait}
          alt="Assad Saeed, Founder and Chief Enterprise Architect of EA-Folks"
          width={160}
          height={160}
          className="h-32 w-32 rounded-full object-cover sm:h-40 sm:w-40"
        />
        <div>
          <blockquote className="font-display text-[1.7rem] font-medium leading-[1.2] tracking-tight sm:text-[2.2rem]">“{founder.quote}”</blockquote>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>
              <span className="font-medium">{founder.name}</span>
              <span className="text-mute"> · {founder.role}</span>
            </p>
            <a href={site.founder.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline">
              <LinkedInIcon className="h-3.5 w-3.5" /> Connect
            </a>
          </div>
        </div>
      </div>

      <dl className="mt-3 grid gap-3 sm:grid-cols-3">
        {founder.highlights.map((h) => (
          <div key={h.label} className="card p-8">
            <dt className="sr-only">{h.label}</dt>
            <dd>
              <span className="block font-display text-5xl font-semibold tracking-tight">{h.value}</span>
              <span className="mt-2 block text-[0.95rem] leading-snug text-mute">{h.label}</span>
            </dd>
          </div>
        ))}
      </dl>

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
