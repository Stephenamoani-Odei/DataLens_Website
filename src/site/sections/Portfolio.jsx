import { useEffect, useState } from 'react';
import { useLocation } from '@tanstack/react-router';
import Section from '../components/Section.jsx';
import { projects } from '../data/content.js';
export default function Portfolio() {
  const cats = ['All', ...new Set(projects.map(p => p.category))];
  const [cat, setCat] = useState('All');
  const hash = useLocation({ select: location => location.hash });
  useEffect(() => {
    if (!projects.some(p => hash === `project-${p.id}`)) return;
    setCat('All');
    // Restore hidden cards before scrolling to a deep-linked project.
    const timer = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ block: 'start' });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [hash]);
  const list = cat === 'All' ? projects : projects.filter(p => p.category === cat);
  return (
    <div className="bg-navy"><Section id="portfolio" eyebrow="Portfolio" title="Turning Ideas Into Digital Experiences." intro="A selection of projects showing how we turn business challenges into working digital solutions.">
      <div data-r className="mb-8 flex flex-wrap gap-2">{cats.map(c => <button key={c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-1.5 text-sm transition ${cat === c ? 'border-cyan text-cyan' : 'border-line text-slate hover:text-white'}`}>{c}</button>)}</div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map(p => (
          <article key={p.id} id={`project-${p.id}`} data-r className="group scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-panel transition hover:border-bright target:border-cyan">
            <div className="h-44 overflow-hidden"><img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
            <div className="p-6">
              <h3 className="font-bold">{p.name}</h3><p className="mt-1 text-sm text-slate">{p.description}</p>
              <div className="my-3 flex flex-wrap gap-2">{p.stack.map(s => <span key={s} className="rounded bg-deep px-2 py-0.5 text-xs text-bright">{s}</span>)}</div>
              <dl className="space-y-1 text-sm text-slate">{[['Challenge',p.challenge],['Solution',p.solution],['Outcome',p.outcome]].map(([k,v]) => <div key={k}><dt className="inline font-semibold text-cloud">{k}: </dt><dd className="inline">{v}</dd></div>)}</dl>
            </div>
          </article>))}
      </div>
    </Section></div>
  );
}
