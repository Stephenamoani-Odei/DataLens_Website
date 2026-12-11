import A from '../components/A.jsx';
import Section from '../components/Section.jsx';
import { ICONS } from '../lib/icons.js';
import { services } from '../data/services.js';
import { ArrowRight } from 'lucide-react';
export default function Solutions() {
  return (
    <Section id="solutions" eyebrow="Solutions" title="Everything You Need to Move Your Business Forward." stagger={0.12}>
      <div data-aos="fade-up" data-aos-anchor-placement="top-bottom" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ icon, title, text }) => { const Icon = ICONS[icon]; return (
          <article key={title} data-aos="fade-up" data-aos-anchor-placement="center-bottom" className="group rounded-2xl border border-line bg-gradient-to-b from-panel to-navy p-6 transition hover:-translate-y-1 hover:border-bright">
            <span className="mb-4 grid h-11 w-11 place-items-center rounded-lg bg-blue/15 text-bright transition-transform group-hover:-translate-y-0.5"><Icon size={22} /></span>
            <h3 className="mb-2 text-lg font-bold">{title}</h3><p className="text-sm text-slate">{text}</p>
            <A href="#contact" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan">Learn More <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></A>
          </article>); })}
      </div>
    </Section>
  );
}
