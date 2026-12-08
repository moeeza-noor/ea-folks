import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate, readingTime, type Article } from "@/data/insights";

export function InsightCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  return (
    <article className={`group relative flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-colors hover:border-brand-600/50 ${featured ? "sm:p-8" : ""}`}>
      <div className="flex flex-wrap items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.12em]">
        <span className="text-brand-600">{article.category}</span>
        {article.status === "sample" && <span className="rounded bg-amber-400/15 px-1.5 py-0.5 text-amber-600">Sample</span>}
      </div>
      <h3 className={`mt-4 font-semibold leading-snug tracking-tight text-ink-900 ${featured ? "text-2xl sm:text-[1.7rem]" : "text-xl"}`}>
        <Link href={`/insights/${article.slug}`} className="after:absolute after:inset-0 group-hover:text-brand-700">
          {article.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-slate">{article.description}</p>
      <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs text-ink-400">
        <span>
          <time dateTime={article.date}>{formatDate(article.date)}</time> · {readingTime(article)} min read
        </span>
        <ArrowUpRight aria-hidden className="h-4 w-4 text-ink-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-600" />
      </div>
    </article>
  );
}
