import A from './A.jsx';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Mail, Menu, X } from 'lucide-react';
import { socialIcons } from './SocialIcons.jsx';
import { emailHref } from '../lib/contact.js';
import { useLocation } from '@tanstack/react-router';
import { gsap } from '../lib/animations.js';
import { nav, contact } from '../data/content.js';
import Logo from './Logo.jsx';
import Button from './Button.jsx';
import AboutNavigation from './AboutNavigation.jsx';
import ThemeSwitcher from './ThemeSwitcher.jsx';
import christmasGreeting from '../../assets/—Pngtree—festive merry christmas and happy_18910067 (1).jpg';
export default function Navbar() {
  const ref = useRef(null);
  const toggleRef = useRef(null);
  const home = useLocation().pathname === '/';
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = event => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (event.key === 'Tab' && ref.current) {
        const controls = Array.from(ref.current.querySelectorAll('a, button')).filter(el => el.getClientRects().length);
        const first = controls[0];
        const last = controls.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    const onResize = () => { if (window.innerWidth >= 1024) setOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => { gsap.from(ref.current, { y: -40, opacity: 0, duration: 0.8, ease: 'power3.out' }); });
    return () => mm.revert();
  }, []);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    nav.forEach(([, id]) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, [home]);
  return (
    <header ref={ref} className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid || open || !home ? 'bg-deep/90 backdrop-blur-md border-b border-line' : 'bg-transparent'}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <A href="#home" aria-label="DataLens home"><Logo /></A>
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {nav.filter(([, id]) => !['solutions', 'products', 'industries'].includes(id)).map(([l, id]) => id === 'about' ? <AboutNavigation key={id} active={active} /> : <A key={id} href={`#${id}`} className={`text-sm transition ${active === id ? 'text-cyan' : 'text-slate hover:text-cloud'}`}>{l}</A>)}
        </nav>
        <div className="flex items-center gap-3"><ThemeSwitcher /><A href="#contact" className="hidden rounded-lg bg-gradient-to-r from-blue to-bright px-4 py-2 text-sm font-semibold text-white lg:block">Let's Talk</A>
        <Button ref={toggleRef} variant="icon" type="button" className="lg:hidden" aria-label="Toggle menu" aria-controls="mobile-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button></div>
      </div>
      <div className={`navbar-greeting ${open ? 'hidden' : ''}`} aria-hidden="true">
        <span className="navbar-greeting-thread" />
        <img src={christmasGreeting} alt="" className="navbar-greeting-image" />
      </div>
      <div id="mobile-navigation" inert={!open} className={`absolute right-0 top-full grid w-2/3 overflow-hidden bg-deep transition-all duration-300 motion-reduce:transition-none lg:hidden ${open ? 'grid-rows-[1fr] border-b border-l border-line' : 'grid-rows-[0fr]'}`}>
        <div className="max-h-[calc(100dvh-4rem)] min-h-0 overflow-y-auto overscroll-contain"><nav aria-label="Mobile primary" className="flex flex-col gap-1 px-5 pb-5">
          {nav.filter(([, id]) => !['solutions', 'products', 'industries'].includes(id)).map(([l, id]) => id === 'about' ? <AboutNavigation key={id} mobile active={active} onNavigate={() => setOpen(false)} /> : <A key={id} href={`#${id}`} onClick={() => setOpen(false)} className={`rounded-md px-2 py-3 ${active === id ? 'text-cyan' : 'text-cloud'}`}>{l}</A>)}
          <div className="mt-3 border-t border-line pt-4"><p className="px-2 text-sm font-semibold text-cloud">Get In Touch</p>
            <A href={emailHref(contact.email)} onClick={() => setOpen(false)} className="mt-2 flex items-center gap-2 break-all rounded-md px-2 py-2 text-sm text-slate hover:text-cyan"><Mail size={16} aria-hidden="true" className="shrink-0" />{contact.email}</A>
            <div className="mt-2 flex gap-2 px-1">{contact.socials.map(([l, h]) => { const Icon = socialIcons[l] || Mail; return <A key={l} href={h} aria-label={l} title={l} className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-slate hover:text-cyan"><Icon size={17} aria-hidden="true" /></A>; })}</div></div>
        </nav></div>
      </div>
    </header>
  );
}
