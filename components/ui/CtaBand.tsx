import { Container } from "./Container";
import { Button } from "./Button";

/* Closing call to action: dark band on the architectural grid, one primary action. */
export function CtaBand({
  title = "Have an architecture decision ahead?",
  text = "Tell us where you are and what you are weighing up. We will reply by email.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-night text-white" aria-label="Request a consultation">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(70%_90%_at_80%_50%,black,transparent)]" />
      <Container className="relative grid items-end gap-10 py-24 sm:py-28 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="kicker text-sky!">Start a conversation</p>
          <h2 className="display-lg mt-6 max-w-3xl">{title}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/60">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" variant="light">
            Request a consultation
          </Button>
          <Button href="/services" variant="ghost-dark">
            Our services
          </Button>
        </div>
      </Container>
    </section>
  );
}
