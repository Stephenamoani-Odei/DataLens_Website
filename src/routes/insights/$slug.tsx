import { createFileRoute, getRouteApi, notFound } from "@tanstack/react-router";
import { articles } from "../../site/data/news-blog.js";
import ArticlePage from "../../site/pages/ArticlePage.jsx";
import NotFound from "../../site/pages/NotFound.jsx";

export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => {
    const article = articles.find((x) => x.slug === params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.article;
    const t = a ? `${a.title} | DataLens` : "Article not found | DataLens";
    const d = a?.excerpt ?? "DataLens insights";
    return {
      meta: [
      { title: t },
      { name: "description", content: d },
      { property: "og:title", content: t },
      { property: "og:description", content: d },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
        ...(a?.image?.startsWith('https://') ? [
          { property: 'og:image', content: a.image },
          { name: 'twitter:image', content: a.image },
        ] : []),
        ...(a ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: () => <ArticlePage article={getRouteApi("/insights/$slug").useLoaderData().article} />,
  notFoundComponent: () => <NotFound />,
});
