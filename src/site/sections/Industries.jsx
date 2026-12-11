import Section from '../components/Section.jsx';
import A from '../components/A.jsx';
import { ArrowUpRight } from 'lucide-react';
import { ICONS } from '../lib/icons.js';
import { industries } from '../data/industries.js';
import { products } from '../data/products.js';
import { projects } from '../data/content.js';
import lines from '../../assets/grey_plot_lines (1).jpg';
export default function Industries() {
  return (
    <div className="relative overflow-hidden">
      <img src={lines} alt="" aria-hidden="true" loading="lazy" className="lines-backdrop pointer-events-none absolute inset-0 h-full w-full select-none object-cover" />
      <Section id="industries" eyebrow="Industries" title="Technology That Adapts to Your Industry." stagger={0.08} className="relative z-10">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map(({ icon, title, text, productIds, projectIds }) => {
          const Icon = ICONS[icon];
          const relatedProducts = productIds.map(id => products.find(p => p.id === id)).filter(Boolean);
          const relatedProjects = projectIds.map(id => projects.find(p => p.id === id)).filter(Boolean);
          const preview = relatedProducts[0];
          const linkClass = 'group flex items-start justify-between gap-3 py-1.5 text-sm text-cloud transition hover:text-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan';
          return (
          <article key={title} className="flex flex-col overflow-hidden rounded-lg border border-line bg-panel transition hover:border-cyan">
            {preview && <A href={`/products/${preview.id}`} aria-label={`${title}: explore ${preview.name}`} className="block aspect-video overflow-hidden focus-visible:outline-2 focus-visible:outline-cyan">
              <img src={preview.image} alt={`${preview.name} mock product dashboard`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 motion-safe:hover:scale-105" />
            </A>}
            <div className="flex flex-1 flex-col p-5">
              <Icon className="mb-3 text-cyan" size={24} aria-hidden="true" />
              <h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm text-slate">{text}</p>
              <div className="mt-5 border-t border-line pt-4">
                <h4 className="mb-1 text-xs font-semibold uppercase tracking-widest text-slate">Relevant products</h4>
                {relatedProducts.map(p => <A key={p.id} href={`/products/${p.id}`} className={linkClass}><span>{p.name}</span><ArrowUpRight size={16} className="mt-0.5 shrink-0" aria-hidden="true" /></A>)}
              </div>
              <div className="mt-4">
                <h4 className="mb-1 text-xs font-semibold uppercase tracking-widest text-slate">Related sample projects</h4>
                {relatedProjects.map(p => <A key={p.id} href={`#project-${p.id}`} className={linkClass}><span>{p.name}</span><ArrowUpRight size={16} className="mt-0.5 shrink-0" aria-hidden="true" /></A>)}
              </div>
            </div>
          </article>); })}
      </div>
    </Section>
    </div>
  );
}
