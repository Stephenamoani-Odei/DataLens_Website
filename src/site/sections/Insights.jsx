import Section from '../components/Section.jsx';
import Button from '../components/Button.jsx';
import ArticleCard from '../components/ArticleCard.jsx';
import { articles } from '../data/news-blog.js';
export default function Insights() {
  return (
    <div className="bg-navy"><Section id="insights" eyebrow="The DataLens Journal" title="News & Blog" intro="Product updates, project stories and practical ideas for building a smarter business." stagger={0.12}>
      <div className="grid gap-6 md:grid-cols-3">
        {articles.slice(0, 3).map((article, index) => <ArticleCard key={article.slug} article={article} animation={['flip-up', 'flip-right', 'fade-left'][index % 3]} />)}
      </div>
      <div className="mt-10"><Button href="/news-blog" variant="secondary">View all news & blog</Button></div>
    </Section></div>
  );
}
