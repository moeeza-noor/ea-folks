import { Mail, Phone, MapPin, Globe, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Contact — Discuss Your Enterprise Architecture",
  description: "Contact EA-Folks in Islamabad to discuss Enterprise Architecture strategy, EA practice establishment, assessments, roadmaps or transformation advisory.",
  path: "/contact",
});

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ interest?: string }> }) {
  const { interest } = await searchParams;
  return (
    <>
      <PageHero
        eyebrow="Contact & consultation"
        title="Let's bring your enterprise architecture into alignment."
        intro="Whether you are establishing an Enterprise Architecture practice, assessing your current landscape or planning a large-scale transformation, let's discuss how EA-Folks can support your objectives."
      />
      <section className="bg-paper py-16 sm:py-24" aria-label="Contact details and enquiry form">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
              <p className="font-display text-xl font-semibold text-ink-900">EA-Folks</p>
              <p className="text-slate">
                {site.location.city}, {site.location.country}
              </p>
              <ul className="mt-6 space-y-4">
                <li>
                  <a href={`mailto:${site.email}`} className="group flex items-start gap-3">
                    <Mail aria-hidden className="mt-0.5 h-5 w-5 text-brand-600" />
                    <span>
                      <span className="block text-xs uppercase tracking-[0.12em] text-ink-400">Email</span>
                      <span className="break-all font-medium text-ink-900 group-hover:text-brand-700">{site.email}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={site.phoneHref} className="group flex items-start gap-3">
                    <Phone aria-hidden className="mt-0.5 h-5 w-5 text-brand-600" />
                    <span>
                      <span className="block text-xs uppercase tracking-[0.12em] text-ink-400">Phone</span>
                      <span className="font-medium text-ink-900 group-hover:text-brand-700">{site.phoneDisplay}</span>
                    </span>
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Globe aria-hidden className="mt-0.5 h-5 w-5 text-brand-600" />
                  <span>
                    <span className="block text-xs uppercase tracking-[0.12em] text-ink-400">Website</span>
                    <span className="font-medium text-ink-900">{site.domain}</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin aria-hidden className="mt-0.5 h-5 w-5 text-brand-600" />
                  <span>
                    <span className="block text-xs uppercase tracking-[0.12em] text-ink-400">Location</span>
                    <span className="font-medium text-ink-900">
                      {site.location.city}, {site.location.country}
                    </span>
                  </span>
                </li>
              </ul>
              <a
                href={site.founder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium text-ink-900 hover:border-brand-600 hover:text-brand-700"
              >
                <LinkedInIcon /> Connect with Assad Saeed
              </a>
            </div>
            <div className="mt-5 flex gap-3 rounded-2xl border border-line bg-white p-5 text-sm leading-relaxed text-slate">
              <ShieldCheck aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-signal-700" />
              <p>
                Enquiries are submitted over HTTPS and delivered to our corporate mailbox over a TLS-encrypted connection. We don&apos;t
                store submissions on the website or share them with third parties.
              </p>
            </div>
          </div>
          <ContactForm defaultInterest={interest} />
        </Container>
      </section>
    </>
  );
}
