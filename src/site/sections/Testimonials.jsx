import Section from '../components/Section.jsx';
import { testimonials, values } from '../data/content.js';
export default function Testimonials() {
  const has = testimonials.length > 0;
  return (
    <Section id="testimonials" eyebrow={has ? 'Testimonials' : 'Our Values'} title={has ? 'What Our Clients Say.' : 'What We Stand For.'}>
      <div className="grid gap-6 md:grid-cols-3">
        {has ? testimonials.map((t, index) => (
          <figure key={t.name} data-aos={['flip-up', 'flip-right', 'fade-left'][index % 3]} className="rounded-2xl border border-line bg-panel p-6">
            <blockquote className="text-slate">{t.text}</blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              <img src={t.image} alt={`${t.name}, ${t.role} at ${t.company}`} loading="lazy" className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-line" />
              <span className="text-sm"><strong>{t.name}</strong>, {t.role}, {t.company}</span>
            </figcaption>
          </figure>)) : values.map(([t, d], index) => (
          <div key={t} data-aos={['flip-up', 'flip-right', 'fade-left'][index % 3]} className="rounded-2xl border border-line bg-panel p-6"><h3 className="font-bold text-cyan">{t}</h3><p className="mt-2 text-sm text-slate">{d}</p></div>))}
      </div>
    </Section>
  );
}
