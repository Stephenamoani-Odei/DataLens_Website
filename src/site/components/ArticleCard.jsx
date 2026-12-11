import A from './A.jsx';
import { ArrowRight } from 'lucide-react';
import { formatArticleDate } from '../data/news-blog.js';

export default function ArticleCard({ article, animation }) {
  return (
    <article data-aos={animation} className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-panel">
      <A href={`/insights/${article.slug}`} aria-label={`Read ${article.title}`} className="block aspect-video overflow-hidden focus-visible:outline-2 focus-visible:outline-cyan">
        <img src={article.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
      </A>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold text-cyan">{article.type} · {article.category}</p>
        <h3 className="mt-3 text-xl font-bold leading-snug"><A href={`/insights/${article.slug}`} className="hover:text-cyan">{article.title}</A></h3>
        <p className="mb-6 mt-3 text-sm leading-relaxed text-slate">{article.excerpt}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs">
          <time dateTime={article.date} className="text-slate">{formatArticleDate(article.date)}</time>
          <A href={`/insights/${article.slug}`} aria-label={`Read article: ${article.title}`} className="inline-flex items-center gap-2 font-semibold text-cyan">Read article <ArrowRight size={14} aria-hidden="true" /></A>
        </div>
      </div>
    </article>
  );
}