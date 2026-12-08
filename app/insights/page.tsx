import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { InsightCard } from "@/components/insights/InsightCard";
import { InsightsFilter } from "@/components/insights/InsightsFilter";
import { CtaBand } from "@/components/ui/CtaBand";
import { categories, getArticles } from "@/data/insights";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Insights — Enterprise Architecture & Transformation",
  description: "Perspectives from EA-Folks on enterprise architecture, business architecture, technology strategy, IT transformation and architecture governance.",
  path: "/insights",
});

export default function InsightsPage() {
  const articles = getArticles();
  return (
    <>
      <PageHero eyebrow="Insights" title="Perspectives on architecture." intro="Notes on enterprise architecture, governance and transformation in banking, telecom and the public sector." />
      <section className="bg-white pb-24 sm:pb-36" aria-label="Articles">
        <Container>
          {articles.some((a) => a.status === "sample") && (
            <p className="mb-8 text-sm text-mute">Preview — the articles below are samples and will be replaced with published EA-Folks content.</p>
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
