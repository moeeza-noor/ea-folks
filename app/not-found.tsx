import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PageHero eyebrow="404 · Not found" title="This page isn't in the architecture." intro="The page you were looking for doesn't exist or has moved.">
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/" variant="signal">
          Back to home
        </Button>
        <Button href="/contact" variant="ghost-dark">
          Contact us
        </Button>
      </div>
    </PageHero>
  );
}
