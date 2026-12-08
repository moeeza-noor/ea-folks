import Image from "next/image";
import { Quote } from "lucide-react";
import { founder } from "@/data/company";
import { site } from "@/lib/site";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";

export function FounderProfile({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
      <div>
        <div className="relative overflow-hidden rounded-2xl border border-line bg-ink-900 p-6 text-white sm:p-8">
          <div aria-hidden className="blueprint-grid absolute inset-0" />
          <div className="relative flex items-center gap-5">
            <Image
              src={site.founder.portrait}
              alt="Portrait of Assad Saeed, Founder and Chief Enterprise Architect of EA-Folks"
              width={160}
              height={160}
              className="h-24 w-24 rounded-full object-cover ring-2 ring-white/15 sm:h-28 sm:w-28"
            />
            <div>
              <p className="font-display text-xl font-semibold">{founder.name}</p>
              <p className="mt-1 text-sm text-ink-300">{founder.role}</p>
              <a
                href={site.founder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-signal-400 hover:text-signal-300"
              >
                <LinkedInIcon className="h-3.5 w-3.5" /> Connect on LinkedIn
              </a>
            </div>
          </div>
          <dl className="relative mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
            {founder.highlights.map((h) => (
              <div key={h.label}>
                <dt className="sr-only">{h.label}</dt>
                <dd>
                  <span className="block font-display text-3xl font-semibold text-white">{h.value}</span>
                  <span className="mt-1 block text-[0.72rem] leading-snug text-ink-300">{h.label}</span>
                </dd>
              </div>
            ))}
          </dl>
          <figure className="relative mt-8 border-t border-white/10 pt-6">
            <Quote aria-hidden className="h-5 w-5 text-signal-400" />
            <blockquote className="mt-2 font-display text-lg leading-snug text-white">{founder.quote}</blockquote>
            <figcaption className="mt-2 text-xs text-ink-400">— {founder.name}</figcaption>
          </figure>
        </div>
      </div>

      <div>
        <div className="space-y-4 text-[1.04rem] leading-relaxed text-slate">
          {founder.bio.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
          <p>
            That experience — on both the client side and the advisory side of large transformations — shapes how EA-Folks works:
            architecture that is standards-based, but practical enough to fund, deliver and govern.
          </p>
        </div>

        {detailed && (
          <div className="mt-10 grid gap-8 sm:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="eyebrow text-brand-600">Career path</p>
              <ol className="mt-4 border-l border-line">
                {founder.career.map((c) => (
                  <li key={c.org} className="relative pb-5 pl-5 last:pb-0">
                    <span aria-hidden className="absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full border border-brand-600 bg-paper" />
                    <p className="font-mono text-[0.68rem] text-ink-400">{c.period}</p>
                    <p className="font-medium text-ink-900">{c.org}</p>
                    <p className="text-sm text-slate">{c.role}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <p className="eyebrow text-brand-600">Credentials</p>
              <ul className="mt-4 space-y-2 text-sm text-ink-800">
                {founder.credentials.map((c) => (
                  <li key={c} className="rounded-lg border border-line bg-white px-3 py-2">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
