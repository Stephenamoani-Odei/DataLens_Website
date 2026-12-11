import { createFileRoute } from '@tanstack/react-router';
import NewsBlogPage from '../site/pages/NewsBlogPage.jsx';

const title = 'News & Blog | DataLens';
const description = 'Read DataLens product updates, project stories and practical advice on AI, business automation and digital transformation.';

export const Route = createFileRoute('/news-blog')({
  head: () => ({ meta: [
    { title },
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: NewsBlogPage,
});