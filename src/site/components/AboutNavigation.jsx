import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import A from './A.jsx';
import Button from './Button.jsx';

export default function AboutNavigation({ mobile = false, active, onNavigate }) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  const toggleRef = useRef(null);
  const children = [['Solutions', 'solutions'], ['Products', 'products'], ['Industries', 'industries']];
  const selected = active === 'about' || children.some(([, id]) => id === active);
  const menuId = mobile ? 'mobile-about-links' : 'desktop-about-links';
  const navigate = () => { setExpanded(false); onNavigate?.(); };

  useEffect(() => {
    if (!expanded) return;
    const outside = event => { if (!ref.current?.contains(event.target)) setExpanded(false); };
    const escape = event => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      setExpanded(false);
      toggleRef.current?.focus();
    };
    document.addEventListener('pointerdown', outside);
    ref.current?.addEventListener('keydown', escape);
    const element = ref.current;
    return () => {
      document.removeEventListener('pointerdown', outside);
      element?.removeEventListener('keydown', escape);
    };
  }, [expanded]);

  return (
    <div ref={ref} className={mobile ? '' : 'relative'} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false); }}>
      <div className={`flex items-center ${mobile ? 'justify-between' : 'gap-1'}`}>
        <A href="#about" onClick={navigate} className={`${mobile ? 'flex-1 rounded-md px-2 py-3' : 'text-sm transition'} ${selected ? 'text-cyan' : 'text-slate hover:text-cloud'}`}>About Us</A>
        <Button ref={toggleRef} variant="icon" type="button" aria-label="About Us subsections" aria-controls={menuId} aria-expanded={expanded} onClick={() => setExpanded(value => !value)} className={`${mobile ? '' : 'h-8! w-8!'} ${selected ? 'text-cyan!' : ''}`}>
          <ChevronDown size={16} aria-hidden="true" className={`transition-transform motion-reduce:transition-none ${expanded ? 'rotate-180' : ''}`} />
        </Button>
      </div>
      {expanded && <div id={menuId} className={mobile ? 'mb-2 ml-4 flex flex-col border-l border-line pl-3' : 'absolute left-0 top-full mt-2 flex min-w-48 flex-col rounded-lg border border-line bg-deep p-2'}>
        {children.map(([label, id]) => <A key={id} href={`#${id}`} onClick={navigate} className={`rounded-md px-3 py-3 text-sm transition hover:bg-panel ${active === id ? 'text-cyan' : 'text-cloud'}`}>{label}</A>)}
      </div>}
    </div>
  );
}