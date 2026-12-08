import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { InsightCard } from "@/components/insights/InsightCard";
import { articles, formatDate, getArticle, getArticles, readingTime, type Block } from "@/data/insights";
import { pageMeta } from "@/lib/meta";
import { JsonLd } from "@/lib/jsonld";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return pageMeta({ title: a.title, description: a.description, path: `/insights/${a.slug}`, noindex: a.status === "sample" });
}

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case "h2":
      return <h2 key={i}>{b.text}</h2>;
    case "h3":
      return <h3 key={i}>{b.text}</h3>;
    case "ul":
      return (
        <ul key={i}>
          {b.items.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      );
    case "quote":
      return <blockquote key={i}>{b.text}</blockquote>;
    default:
      return <p key={i}>{b.text}</p>;
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const related = getArticles().filter((x) => x.slug !== a.slug).slice(0, 2);

  return (
    <>
      {a.status === "published" && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.description,
            datePublished: a.date,
            author: { "@type": "Organization", name: a.author },
            publisher: { "@id": `${site.url}/#organization` },
            mainEntityOfPage: `${site.url}/insights/${a.slug}`,
          }}
        />
      )}
      <article>
        <header className="on-dark relative overflow-hidden bg-ink-950 text-white">
          <div aria-hidden className="blueprint-grid absolute inset-0" />
          <Container className="relative pb-14 pt-32 sm:pt-40">
            <div className="mx-auto max-w-3xl">
              <Link href="/insights" className="inline-flex items-center gap-2 text-sm text-ink-300 hover:text-white">
                <ArrowLeft aria-hidden className="h-4 w-4" /> All insights
              </Link>
              <p className="eyebrow mt-8 flex flex-wrap items-center gap-3 text-signal-400">
                {a.category}
                {a.status === "sample" && <span className="rounded bg-amber-400/20 px-1.5 py-0.5 text-amber-400">Sample article</span>}
              </p>
              <h1 className="mt-4 text-[2.2rem] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-[3rem]">{a.title}</h1>
              <p className="mt-5 text-lg leading-relaxed text-ink-300">{a.description}</p>
              <p className="mt-6 text-sm text-ink-400">
                {a.author} · <time dateTime={a.date}>{formatDate(a.date)}</time> · {readingTime(a)} min read
              </p>
            </div>
          </Container>
        </header>
        <div className="bg-white py-14 sm:py-20">
          <Container>
            <div className="prose-ea mx-auto max-w-[44rem] text-[1.06rem]">
              {a.status === "sample" && (
                <p className="rounded-lg border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-ink-800!">
                  This is sample content created to demonstrate the article layout. It is not a published EA-Folks article.
                </p>
              )}
              {a.body.map(renderBlock)}
            </div>
          </Container>
        </div>
      </article>
      {related.length > 0 && (
        <section className="bg-paper py-16" aria-labelledby="related-title">
          <Container>
            <h2 id="related-title" className="text-2xl font-semibold text-ink-900">
              More insights
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {related.map((r) => (
                <InsightCard key={r.slug} article={r} />
              ))}
            </div>
          </Container>
        </section>
      )}
      <CtaBand />
    </>
  );
}
