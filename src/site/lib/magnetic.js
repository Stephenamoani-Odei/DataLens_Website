import { gsap } from 'gsap';
// Magnetic pull for every button, hero CTAs included.
const SELECTOR = 'button, a.rounded-lg';
export function enableMagneticButtons() {
  const mq = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
  let current = null;
  const reset = el => gsap.to(el, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.3)', overwrite: true });
  const onMove = e => {
    if (!mq.matches) return;
    const el = e.target.closest?.(SELECTOR);
    if (current && current !== el) { reset(current); current = null; }
    if (!el || el.disabled) return;
    current = el;
    const r = el.getBoundingClientRect();
    const tx = Number(gsap.getProperty(el, 'x')) || 0, ty = Number(gsap.getProperty(el, 'y')) || 0;
    const cx = r.left - tx + r.width / 2, cy = r.top - ty + r.height / 2;
    const x = Math.max(-32, Math.min(32, (e.clientX - cx) * 0.45));
    const y = Math.max(-20, Math.min(20, (e.clientY - cy) * 0.45));
    gsap.to(el, { x, y, duration: 0.35, ease: 'power3.out', overwrite: true });
  };
  const onLeave = () => { if (current) { reset(current); current = null; } };
  document.addEventListener('mousemove', onMove, { passive: true });
  document.documentElement.addEventListener('mouseleave', onLeave);
  return () => {
    document.removeEventListener('mousemove', onMove);
    document.documentElement.removeEventListener('mouseleave', onLeave);
    if (current) gsap.set(current, { x: 0, y: 0 });
  };
}
