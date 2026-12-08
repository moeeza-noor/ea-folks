import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { InsightCard } from "@/components/insights/InsightCard";
import { CtaBand } from "@/components/ui/CtaBand";
import { categories, getArticles } from "@/data/insights";
import { pageMeta } from "@/lib/meta";
import { InsightsFilter } from "@/components/insights/InsightsFilter";

export const metadata = pageMeta({
  title: "Insights — Enterprise Architecture & Transformation",
  description: "Perspectives from EA-Folks on enterprise architecture, business architecture, technology strategy, IT transformation and architecture governance.",
  path: "/insights",
});

export default function InsightsPage() {
  const articles = getArticles();
  const hasSamples = articles.some((a) => a.status === "sample");
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Perspectives on architecture and transformation."
        intro="A growing knowledge hub on enterprise architecture, governance and transformation in banking, telecommunications and the public sector."
      />
      <section className="bg-paper py-16 sm:py-24" aria-label="Articles">
        <Container>
          {hasSamples && (
            <p className="mb-8 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-ink-800">
              <strong className="font-medium">Preview:</strong> the articles below are sample content that demonstrates the Insights layout.
              They will be replaced with published EA-Folks articles.
            </p>
          )}
          <InsightsFilter categories={[...categories]}>
            {articles.map((a) => (
              <div key={a.slug} data-category={a.category}>
                <InsightCard article={a} />
              </div>
            ))}
          </InsightsFilter>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
