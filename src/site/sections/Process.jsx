import { useLayoutEffect, useRef } from 'react';
import Section from '../components/Section.jsx';
import { gsap } from '../lib/animations.js';
import { steps } from '../data/content.js';
export default function Process() {
  const box = useRef(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(box.current.querySelectorAll('[data-line]'), { scaleX: 0, transformOrigin: 'left center', duration: 1.2, ease: 'power2.out', scrollTrigger: { trigger: box.current, start: 'top 80%', once: true } });
    });
    return () => mm.revert();
  }, []);
  return (
    <Section id="process" eyebrow="Process" title="From Ideas to Intelligent Solutions." stagger={0.2}>
      <div ref={box} className="relative grid gap-10 border-l border-line pl-6 md:grid-cols-4 md:gap-6 md:border-l-0 md:pl-0">
        <div data-line className="absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-blue to-cyan md:block" />
        {steps.map(([n, t, d]) => (
          <div key={n} data-r className="relative">
            <span className="relative z-10 mb-4 grid h-10 w-10 place-items-center rounded-full border border-bright bg-deep text-sm font-bold text-cyan">{n}</span>
            <h3 className="font-bold">{t}</h3><p className="mt-1 text-sm text-slate">{d}</p>
          </div>))}
      </div>
    </Section>
  );
}
