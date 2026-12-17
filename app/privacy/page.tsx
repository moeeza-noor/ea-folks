import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({ title: "Privacy Notice", description: "How EA-Folks handles information submitted through ea-folks.com.", path: "/privacy" });

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy notice" intro="How we handle the information you share with us through this website." />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="prose-ea mx-auto max-w-[44rem]">
            <h2>What we collect</h2>
            <p>
              When you submit the consultation enquiry form we receive the details you provide: your name, organization, business email,
              industry, area of interest and description of requirements. Basic technical data (IP address and browser type) is included to
              help us prevent spam and abuse.
            </p>
            <h2>How we use it</h2>
            <p>We use these details only to respond to your enquiry and to discuss a potential engagement. We do not sell or share them with third parties for marketing.</p>
            <h2>How it is transmitted and stored</h2>
            <p>
              Submissions are sent over HTTPS and recorded in a private enquiries log (a Google Sheet hosted by Google, which only EA-Folks can access), and may
              also be delivered to our corporate mailbox over a TLS-encrypted connection. The website itself does not store submissions. We keep
              enquiries only as long as needed for the enquiry and any resulting engagement.
            </p>
            <h2>Cookies and analytics</h2>
            <p>This website does not use advertising or tracking cookies.</p>
            <h2>Your choices</h2>
            <p>
              You can ask us to access, correct or delete the information you have sent us by submitting a request through the{" "}
              <a href="/contact" className="text-accent underline underline-offset-2">
                contact form
              </a>
              .
            </p>
            <p className="text-sm">Last updated: December 2026.</p>
          </div>
        </Container>
      </section>
    </>
  );
}
