import { ICONS } from '../lib/icons.js';
import { Check } from 'lucide-react';
import Button from './Button.jsx';
export default function ProductCard({ product: p }) {
  const Icon = ICONS[p.icon];
  return (
    <article data-r className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-panel transition hover:-translate-y-1 hover:border-bright">
      <div className="relative h-52 overflow-hidden bg-deep">
        {p.image ? <img src={p.image} alt={`${p.name} interface`} loading="lazy" className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /> :
          <div className="m-4 h-[calc(100%-2rem)] rounded-xl border border-line bg-navy/80 p-3 transition-transform duration-500 group-hover:scale-105" aria-label="Interface preview placeholder" role="img">
            <div className="mb-3 flex gap-1.5">{[0,1,2].map(i => <i key={i} className="h-2 w-2 rounded-full bg-line" />)}</div>
            <div className="flex h-28 items-end gap-2">{[40,65,50,80,60,95,75].map((h,i) => <div key={i} style={{height:`${h}%`}} className="flex-1 rounded-t bg-gradient-to-t from-blue to-cyan opacity-80" />)}</div>
          </div>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-lg bg-blue/15 text-bright"><Icon size={20} /></span>
          <div><h3 className="font-bold">{p.name}</h3><p className="text-xs text-cyan">{p.category}</p></div></div>
        <p className="text-sm text-slate">{p.description}</p>
        <ul className="my-4 space-y-2 text-sm">{p.features.map(f => <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 text-cyan" />{f}</li>)}</ul>
        <div className="mt-auto flex flex-col gap-2 sm:flex-row"><Button href={`/products/${p.id}`} variant="secondary">Learn More</Button>{p.demo && <Button href="#contact">Request a Demo</Button>}</div>
      </div>
    </article>
  );
}
