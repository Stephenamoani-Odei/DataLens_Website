import { useState } from 'react';
import Button from '../components/Button.jsx';
import ArticleCard from '../components/ArticleCard.jsx';
import { filterArticles } from '../data/news-blog.js';

export default function NewsBlogPage() {
  const [type, setType] = useState('All');
  const visible = filterArticles(type);
  return (
    <main className="mx-auto min-h-[70vh] max-w-7xl px-5 pb-20 pt-32">
      <p className="text-xs font-semibold uppercase tracking-widest text-cyan">The DataLens Journal</p>
      <h1 className="mt-3 text-4xl font-bold md:text-5xl">News & Blog</h1>
      <p className="mt-5 max-w-2xl text-slate">Product updates, project stories and practical ideas for building a smarter business.</p>
      <div className="mb-8 mt-8 flex flex-wrap gap-3" role="group" aria-label="Article type">
        {['All', 'News', 'Blog'].map(value => <Button key={value} type="button" variant={type === value ? 'primary' : 'secondary'} aria-pressed={type === value} onClick={() => setType(value)} className="w-auto!">{value}</Button>)}
      </div>
      <p className="mb-5 text-sm text-slate" aria-live="polite">{visible.length} articles</p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{visible.map((article, index) => <ArticleCard key={article.slug} article={article} animation={['flip-up', 'flip-right', 'fade-left'][index % 3]} />)}</div>
    </main>
  );
}