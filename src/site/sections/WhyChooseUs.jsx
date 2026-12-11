import Section from '../components/Section.jsx';
import { ICONS } from '../lib/icons.js';
import { why } from '../data/content.js';
export default function WhyChooseUs() {
  return (
    <div className="bg-navy"><Section id="why" eyebrow="Why DataLens" title="Why Businesses Choose DataLens." stagger={0.1}>
      <div data-aos="fade-up" data-aos-anchor-placement="top-bottom" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {why.map(({ icon, title, text }) => { const Icon = ICONS[icon]; return (
          <div key={title} data-aos="fade-up" data-aos-anchor-placement="center-bottom" className="flex gap-4 rounded-2xl border border-line bg-panel p-6">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-cyan/10 text-cyan"><Icon size={22} /></span>
            <div><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm text-slate">{text}</p></div>
          </div>); })}
      </div>
    </Section></div>
  );
}
