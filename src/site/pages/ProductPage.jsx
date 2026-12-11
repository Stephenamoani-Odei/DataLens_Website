import { Check } from 'lucide-react';
import PageShell from '../components/PageShell.jsx';
import Button from '../components/Button.jsx';
import { ICONS } from '../lib/icons.js';
export default function ProductPage({ product: p }) {
  
  const Icon = ICONS[p.icon];
  return (
    <PageShell>
      <p className="mb-2 text-xs uppercase tracking-widest text-cyan">{p.category}</p>
      <h1 className="flex items-center gap-3 text-4xl font-bold"><Icon className="text-bright" />{p.name}</h1>
      <p className="mt-4 text-slate">{p.description}</p>
      {p.image && <img src={p.image} alt={`${p.name} interface`} className="mt-8 aspect-video w-full rounded-2xl border border-line object-cover" />}
      <h2 className="mb-3 mt-10 text-xl font-bold">Key features</h2>
      <ul className="space-y-2">{p.features.map(f => <li key={f} className="flex gap-2"><Check size={18} className="mt-0.5 text-cyan" />{f}</li>)}</ul>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">{p.demo && <Button href="#contact">Request a Demo</Button>}<Button href="/#products" variant="secondary">All products</Button></div>
    </PageShell>
  );
}
