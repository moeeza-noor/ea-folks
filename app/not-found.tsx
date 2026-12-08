import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="This page isn’t part of the architecture." intro="The page you’re looking for doesn’t exist or has moved.">
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/">Back to home</Button>
        <Button href="/contact" variant="secondary">
          Contact us
        </Button>
      </div>
    </PageHero>
  );
}
