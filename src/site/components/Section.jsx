import { useRef } from 'react';
import { useReveal } from '../lib/animations.js';
export default function Section({ id, eyebrow, title, intro, children, stagger, scale, className = '' }) {
  const ref = useRef(null);
  useReveal(ref, { stagger, scale });
  return (
    <section id={id} ref={ref} className={`mx-auto max-w-7xl px-5 py-20 md:py-28 ${className}`}>
      <div className="mb-12 max-w-3xl">
        {eyebrow && <p data-r className="mb-3 text-xs font-semibold uppercase tracking-widest text-cyan">{eyebrow}</p>}
        <h2 data-r className="text-3xl font-bold leading-tight md:text-5xl">{title}</h2>
        {intro && <p data-r className="mt-4 text-slate">{intro}</p>}
      </div>
      {children}
    </section>
  );
}
