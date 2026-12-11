import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { nav, site } from "@/lib/site";
import { services } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

/* Footer: brand line, navigation and the enquiry form as the single point of contact.
   Deliberately carries no personal phone numbers or email addresses. */
export function Footer() {
  return (
    <footer className="bg-white text-sm">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 leading-relaxed text-mute">
            Specialist Enterprise Architecture and IT transformation consulting for banks, telecom operators, service providers and government.
          </p>
          <Link href="/contact" className="group mt-6 inline-flex items-center gap-2 font-medium text-ink hover:text-brand">
            Send us an enquiry <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <nav aria-label="Services">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink">Services</p>
          <ul className="mt-5 space-y-2.5 text-mute">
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
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink">Company</p>
          <ul className="mt-5 space-y-2.5 text-mute">
            {nav.slice(1).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-ink">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <Container>
        <div className="flex flex-col gap-2 border-t border-hair py-6 text-xs text-mute sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.location.city}, {site.location.country}
        </p>
        <Link href="/privacy" className="hover:text-ink">
          Privacy notice
        </Link>
        </div>
      </Container>
    </footer>
  );
}
