import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Request a Consultation — Enterprise Architecture",
  description:
    "Request a consultation with EA-Folks on Enterprise Architecture strategy, EA practice establishment, assessments, target-state roadmaps or technology advisory.",
  path: "/contact",
});

const steps = [
  { t: "Tell us the context", d: "The decision, program or challenge in front of you." },
  { t: "We review and reply", d: "We read every enquiry and respond by email." },
  { t: "A focused conversation", d: "If there is a fit, we arrange a call to explore it." },
];

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ interest?: string }> }) {
  const { interest } = await searchParams;
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s talk architecture." intro="Tell us where you are. We’ll take it from there." />
      <section className="bg-white py-16 sm:py-24" aria-label="Enquiry form">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <p className="kicker">What happens next</p>
            <ol className="mt-8 border-t border-hair">
              {steps.map((s, i) => (
                <li key={s.t} className="grid grid-cols-[40px_1fr] border-b border-hair py-6">
                  <span className="text-sm tabular-nums text-brand">0{i + 1}</span>
                  <span>
                    <span className="block font-display text-lg font-semibold tracking-tight">{s.t}</span>
                    <span className="mt-1 block text-[0.95rem] leading-relaxed text-mute">{s.d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-mute">
              Your enquiry is sent over an encrypted connection to a private enquiries log, and used only to respond to you. It is never shared.
            </p>
          </div>
          <ContactForm defaultInterest={interest} />
        </Container>
      </section>
    </>
  );
}
