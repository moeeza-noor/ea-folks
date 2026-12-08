import Link from "next/link";
import { nav, site } from "@/lib/site";
import { services } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";

export function Footer() {
  return (
    <footer className="bg-white text-sm">
      <Container className="grid gap-12 border-t border-hair py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs leading-relaxed text-mute">Enterprise Architecture consulting for banks, telcos, CSPs and government.</p>
        </div>
        <nav aria-label="Services">
          <p className="font-medium text-ink">Services</p>
          <ul className="mt-4 space-y-2.5 text-mute">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/services#${s.id}`} className="hover:text-ink">
                  {s.short}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <p className="font-medium text-ink">Company</p>
          <ul className="mt-4 space-y-2.5 text-mute">
            {nav.slice(1).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-ink">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-medium text-ink">Contact</p>
          <address className="mt-4 space-y-2.5 not-italic text-mute">
            <a href={`mailto:${site.email}`} className="block break-all hover:text-ink">
              {site.email}
            </a>
            <a href={site.phoneHref} className="block hover:text-ink">
              {site.phoneDisplay}
            </a>
            <p>
              {site.location.city}, {site.location.country}
            </p>
            <a href={site.founder.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 pt-1 hover:text-ink">
              <LinkedInIcon className="h-4 w-4" /> LinkedIn
            </a>
          </address>
        </div>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-hair py-6 text-xs text-mute sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <Link href="/privacy" className="hover:text-ink">
          Privacy
        </Link>
      </Container>
    </footer>
  );
}
