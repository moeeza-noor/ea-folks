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
        eyebrow="Contact"
        title="Let’s talk architecture."
        intro="Establishing an EA practice, assessing your landscape or planning a large transformation — tell us where you are, and we’ll respond personally."
      />
      <section className="bg-white pb-24 sm:pb-36" aria-label="Contact details and enquiry form">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div className="space-y-10">
            {[
              { label: "Email", value: site.email, href: `mailto:${site.email}` },
              { label: "Phone", value: site.phoneDisplay, href: site.phoneHref },
              { label: "Office", value: `${site.location.city}, ${site.location.country}` },
              { label: "Web", value: site.domain },
            ].map((c) => (
              <div key={c.label}>
                <p className="text-sm text-mute">{c.label}</p>
                {c.href ? (
                  <a href={c.href} className="mt-1 block break-all font-display text-2xl font-semibold tracking-tight hover:text-accent">
                    {c.value}
                  </a>
                ) : (
                  <p className="mt-1 font-display text-2xl font-semibold tracking-tight">{c.value}</p>
                )}
              </div>
            ))}
            <a href={site.founder.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">
              <LinkedInIcon className="h-4 w-4" /> Connect with Assad Saeed
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-mute">
              Enquiries are sent over HTTPS and delivered to our mailbox over an encrypted (TLS) connection. We don’t store them on this
              website or share them with anyone.
            </p>
          </div>
          <ContactForm defaultInterest={interest} />
        </Container>
      </section>
    </>
  );
}
