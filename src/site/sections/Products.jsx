import Section from '../components/Section.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { products } from '../data/products.js';
export default function Products() {
  return (
    <div className="bg-navy"><Section id="products" eyebrow="Products" title="Powerful Products. Designed to Make a Difference." scale stagger={0.15}
      intro="Discover digital products designed to simplify complex processes, improve productivity and create better experiences.">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{products.map(p => <ProductCard key={p.id} product={p} />)}</div>
    </Section></div>
  );
}
