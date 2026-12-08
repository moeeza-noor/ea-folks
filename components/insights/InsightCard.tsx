import Link from "next/link";
import { formatDate, readingTime, type Article } from "@/data/insights";

export function InsightCard({ article }: { article: Article }) {
  return (
    <article className="card group relative flex h-full flex-col p-8 transition-colors hover:bg-mist-2">
      <p className="text-sm text-accent">
        {article.category}
        {article.status === "sample" && <span className="ml-2 text-mute">· Sample</span>}
      </p>
      <h3 className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight">
        <Link href={`/insights/${article.slug}`} className="after:absolute after:inset-0">
          {article.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 leading-relaxed text-ink-2">{article.description}</p>
      <p className="mt-8 text-sm text-mute">
        <time dateTime={article.date}>{formatDate(article.date)}</time> · {readingTime(article)} min read
      </p>
    </article>
  );
}
