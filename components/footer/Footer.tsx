import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { nav, site } from "@/lib/site";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { Container } from "@/components/ui/Container";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";

export function Footer() {
  return (
    <footer className="on-dark border-t border-white/10 bg-ink-950 text-ink-300">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Image src="/assets/logo-white.png" alt="EA-Folks" width={640} height={553} className="h-20 w-auto" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">
            Specialized Enterprise Architecture consulting — practical, standards-based EA services for banks, telcos, CSPs and government.
          </p>
          <a
            href={site.founder.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm text-ink-200 hover:text-white"
          >
            <LinkedInIcon /> Assad Saeed on LinkedIn
          </a>
        </div>
        <nav aria-label="Footer — services">
          <p className="eyebrow text-ink-400">Services</p>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/services#${s.id}`} className="hover:text-white">
                  {s.short}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer — company">
          <p className="eyebrow text-ink-400">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.slice(1).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="eyebrow mt-8 text-ink-400">Industries</p>
          <ul className="mt-4 space-y-2 text-sm">
            {industries.map((i) => (
              <li key={i.id}>
                <Link href={`/industries#${i.id}`} className="hover:text-white">
                  {i.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow text-ink-400">Contact</p>
          <address className="mt-4 space-y-3 text-sm not-italic">
            <a href={`mailto:${site.email}`} className="flex items-start gap-2.5 break-all hover:text-white">
              <Mail aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-signal-400" /> {site.email}
            </a>
            <a href={site.phoneHref} className="flex items-center gap-2.5 hover:text-white">
              <Phone aria-hidden className="h-4 w-4 text-signal-400" /> {site.phoneDisplay}
            </a>
            <p className="flex items-center gap-2.5">
              <MapPin aria-hidden className="h-4 w-4 text-signal-400" /> {site.location.city}, {site.location.country}
            </p>
          </address>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <span>{site.domain}</span>
          </p>
        </Container>
      </div>
    </footer>
  );
}
