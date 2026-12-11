import { describe, expect, it } from 'vitest';
import { articles, filterArticles } from '../site/data/news-blog.js';

describe('News and blog catalogue', () => {
  it('filters news separately from blog articles', () => {
    expect(filterArticles('News').map(article => article.slug)).toEqual([
      'inside-the-insightboard-demo', 'behind-the-booking-demo',
    ]);
    expect(filterArticles('Blog').map(article => article.slug)).toEqual([
      'ai-for-small-businesses', 'automate-repetitive-work', 'digital-transformation-roadmap',
    ]);
    expect(filterArticles('All')).toEqual(articles);
  });

  it('keeps article identifiers unique for working detail links', () => {
    expect(new Set(articles.map(article => article.slug)).size).toBe(articles.length);
  });
});