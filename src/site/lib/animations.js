import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export { gsap };

// Animate each item at its own viewport entry; never hide an entire tall section.
export function useReveal(ref, { stagger = 0.12, scale = false } = {}) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!ref.current) return;
      ref.current.querySelectorAll('[data-r]').forEach((element, index) => {
        gsap.fromTo(element, { opacity: 0, y: 24, scale: scale ? 0.95 : 1 }, {
          opacity: 1, y: 0, scale: 1, duration: 0.65, delay: (index % 3) * stagger,
          ease: 'power3.out', immediateRender: false, clearProps: 'opacity,transform',
          scrollTrigger: { trigger: element, start: 'top 90%', once: true },
        });
      });
    });
    return () => mm.revert();
  }, [ref, stagger, scale]);
}
