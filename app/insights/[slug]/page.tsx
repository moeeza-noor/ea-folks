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
        <header className="bg-white">
          <Container className="pb-12 pt-36 sm:pt-44">
            <div className="mx-auto max-w-3xl">
              <Link href="/insights" className="inline-flex items-center gap-1.5 text-sm text-mute hover:text-ink">
                <ArrowLeft aria-hidden className="h-4 w-4" /> Insights
              </Link>
              <p className="kicker mt-10">
                {a.category}
                {a.status === "sample" && <span className="ml-2 font-normal text-mute">· Sample article</span>}
              </p>
              <h1 className="display-lg mt-4">{a.title}</h1>
              <p className="lede mt-6">{a.description}</p>
              <p className="mt-8 text-sm text-mute">
                {a.author} · <time dateTime={a.date}>{formatDate(a.date)}</time> · {readingTime(a)} min read
              </p>
            </div>
          </Container>
        </header>
        <Container className="pb-24">
          <div className="prose-ea mx-auto max-w-3xl border-t border-hair pt-12">
            {a.status === "sample" && <p className="border-l-2 border-brand pl-4 text-sm!">Sample content created to demonstrate the layout — not a published EA-Folks article.</p>}
            {a.body.map(renderBlock)}
          </div>
        </Container>
      </article>
      {related.length > 0 && (
        <section className="bg-white pb-24" aria-labelledby="related-title">
          <Container>
            <h2 id="related-title" className="display-md">
              More insights
            </h2>
            <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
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
