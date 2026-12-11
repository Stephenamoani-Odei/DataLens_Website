import { createFileRoute, getRouteApi, notFound } from "@tanstack/react-router";
import { products } from "../../site/data/products.js";
import ProductPage from "../../site/pages/ProductPage.jsx";
import NotFound from "../../site/pages/NotFound.jsx";

export const Route = createFileRoute("/products/$id")({
  loader: ({ params }) => {
    const product = products.find((x) => x.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    const t = p ? `${p.name} | DataLens` : "Product not found | DataLens";
    const d = p?.description ?? "DataLens product";
    return {
      meta: [
      { title: t },
      { name: "description", content: d },
      { property: "og:title", content: t },
      { property: "og:description", content: d },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
        ...(p?.image?.startsWith('https://') ? [
          { property: 'og:image', content: p.image },
          { name: 'twitter:image', content: p.image },
        ] : []),
        ...(p ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: () => <ProductPage product={getRouteApi("/products/$id").useLoaderData().product} />,
  notFoundComponent: () => <NotFound />,
});
