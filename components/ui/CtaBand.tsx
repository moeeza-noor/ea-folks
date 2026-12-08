import { Container } from "./Container";
import { Button } from "./Button";
import { site } from "@/lib/site";

export function CtaBand({
  title = "Let’s bring your architecture into alignment.",
  text = "Establishing an EA practice, assessing your landscape or planning a large transformation — start with a conversation.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-white px-3 pb-3 sm:px-4 sm:pb-4" aria-label="Start a conversation">
      <div className="relative overflow-hidden rounded-[32px] bg-night text-white">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_80%_at_80%_0%,rgba(26,111,224,0.35),transparent_70%),radial-gradient(40%_60%_at_10%_100%,rgba(110,231,200,0.12),transparent_70%)]" />
        <Container className="relative py-24 text-center sm:py-32">
          <h2 className="display-lg mx-auto max-w-4xl">{title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/60">{text}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href="/contact" variant="light">
              Discuss your architecture
            </Button>
            <Button href={`mailto:${site.email}`} variant="ghost-dark">
              {site.email}
            </Button>
          </div>
        </Container>
      </div>
    </section>
  );
}
