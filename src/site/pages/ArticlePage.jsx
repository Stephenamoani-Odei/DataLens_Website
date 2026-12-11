import PageShell from '../components/PageShell.jsx';
import Button from '../components/Button.jsx';
import { formatArticleDate } from '../data/news-blog.js';
export default function ArticlePage({ article: a }) {
  
  return (
    <PageShell>
      <p className="text-xs uppercase tracking-widest text-cyan">{a.type} · {a.category}</p>
      <h1 className="mt-2 text-3xl font-bold leading-tight md:text-4xl">{a.title}</h1>
      <p className="mt-4 text-sm text-slate">{a.author} · <time dateTime={a.date}>{formatArticleDate(a.date)}</time></p>
      {a.image && <img src={a.image} alt="" className="mt-8 aspect-video w-full rounded-2xl border border-line object-cover" />}
      <div className="mb-10 mt-6 space-y-5 leading-relaxed text-slate">{a.body.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
      <Button href="/news-blog" variant="secondary">All news & blog</Button>
    </PageShell>
  );
}
