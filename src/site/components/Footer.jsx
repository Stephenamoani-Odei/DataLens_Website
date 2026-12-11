import A from './A.jsx';
import Logo from './Logo.jsx';
import { nav, contact } from '../data/content.js';
import { services } from '../data/services.js';
import { products } from '../data/products.js';
import { emailHref } from '../lib/contact.js';
const col = 'space-y-2 text-sm text-slate';
export default function Footer() {
  return (
    <footer className="border-t border-line bg-deep">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-5">
        <div className="md:col-span-2"><Logo /><p className="mt-3 max-w-sm text-sm text-slate">Smart Digital Solutions. Real Business Impact.</p>
          <div className="mt-4 flex gap-4 text-sm text-slate">{contact.socials.map(([l,h]) => <A key={l} href={h} className="hover:text-cyan">{l}</A>)}</div></div>
        <div><h3 className="mb-3 text-sm font-semibold">Navigate</h3><ul className={col}>{nav.map(([l,id]) => <li key={id}><A href={`#${id}`} className="hover:text-white">{l}</A></li>)}</ul></div>
        <div><h3 className="mb-3 text-sm font-semibold">Solutions</h3><ul className={col}>{services.slice(0,4).map(s => <li key={s.title}><A href="#solutions" className="hover:text-white">{s.title}</A></li>)}</ul>
          <h3 className="mb-3 mt-5 text-sm font-semibold">Products</h3><ul className={col}>{products.map(p => <li key={p.id}><A href={`/products/${p.id}`} className="hover:text-white">{p.name}</A></li>)}</ul></div>
        <div><h3 className="mb-3 text-sm font-semibold">Contact</h3><ul className={col}><li><A href={emailHref(contact.email)} className="break-all hover:text-cyan">{contact.email}</A></li></ul></div>
      </div>
      <div className="border-t border-line px-5 py-5 text-center text-xs text-slate">
        © {new Date().getFullYear()} DataLens. All rights reserved. · <A href="/privacy" className="hover:text-white">Privacy Policy</A> · <A href="/terms" className="hover:text-white">Terms and Conditions</A>
      </div>
    </footer>
  );
}
