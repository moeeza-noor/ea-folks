import { Mail, Phone } from "lucide-react";
import { Container } from "./Container";
import { Button } from "./Button";
import { site } from "@/lib/site";

export function CtaBand({
  title = "Let's bring your enterprise architecture into alignment.",
  text = "Whether you are establishing an Enterprise Architecture practice, assessing your current landscape or planning a large-scale transformation, let's discuss how EA-Folks can support your objectives.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-ink-900 text-white" aria-label="Start a conversation">
      <div aria-hidden className="blueprint-grid absolute inset-0" />
      <Container className="relative grid gap-10 py-20 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow text-signal-400">Start a conversation</p>
          <h2 className="mt-4 text-[2rem] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-[2.7rem]">{title}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-300">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact" variant="signal">
              Discuss Your Architecture
            </Button>
          </div>
        </div>
        <div className="space-y-3 border-t border-white/10 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-ink-200 hover:text-white">
            <Mail aria-hidden className="h-4 w-4 text-signal-400" /> {site.email}
          </a>
          <a href={site.phoneHref} className="flex items-center gap-3 text-ink-200 hover:text-white">
            <Phone aria-hidden className="h-4 w-4 text-signal-400" /> {site.phoneDisplay}
          </a>
          <p className="pl-7 text-sm text-ink-400">
            {site.location.city}, {site.location.country}
          </p>
        </div>
      </Container>
    </section>
  );
}
