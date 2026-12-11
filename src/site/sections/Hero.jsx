import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/animations.js';
import Button from '../components/Button.jsx';
import HeroBackground from '../components/HeroBackground.jsx';
const headline = 'Building Intelligent Digital Solutions for a Smarter Future.'.split(' ');
export function replayScrambleOnScroll(trigger) {
  // Finish the current reveal before replaying, so frequent scroll events do not
  // continually reset it to random characters. Never scramble off-screen.
  if (trigger.isActive && trigger.animation?.progress() === 1) {
    trigger.animation.restart();
  }
}
export default function Hero() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    let cancelled = false;
    const mm = gsap.matchMedia();
    const setup = async () => {
      // The plugin creates random character pools at import time; load only in the browser.
      const { ScrambleTextPlugin } = await import('gsap/ScrambleTextPlugin');
      if (cancelled || !ref.current) return;
      gsap.registerPlugin(ScrambleTextPlugin);
      mm.add('(prefers-reduced-motion: no-preference)', () => {
      const q = (s) => ref.current.querySelectorAll(s);
      const heading = ref.current.querySelector('h1');
      if (!heading) return;
      const scramble = gsap.timeline({
        scrollTrigger: {
          trigger: heading,
          start: 'center bottom',
          // Returning from below must wait for the text, not the bottom of the hero.
          end: () => `center top+=${(document.querySelector('header')?.getBoundingClientRect().height ?? 72) + 16}`,
          toggleActions: 'restart none restart none',
          onUpdate: replayScrambleOnScroll,
          invalidateOnRefresh: true,
        },
      });
      q('[data-w]').forEach((element, index) => {
        scramble.to(element, { duration: 1, scrambleText: headline[index] }, 0);
        // Each word fades in sliding from the right while its letters scramble.
        scramble.fromTo(element,
          { opacity: 0, x: 24 },
          { opacity: 1, x: 0, duration: 1, ease: 'power2.out', immediateRender: false },
          index * 0.06,
        );
      });
      gsap.timeline({ delay: 0.3 })
        .from(q('[data-sub]'), { y: 24, opacity: 0, duration: 0.8, ease: 'power2.out' })
        .from(q('[data-cta]'), { scale: 0.9, opacity: 0, duration: 0.6, stagger: 0.12, ease: 'back.out(1.4)' }, '-=0.4');
      });
    };
    void setup();
    return () => { cancelled = true; mm.revert(); };
  }, []);
  return (
    <section id="home" ref={ref} className="theme-dark relative flex min-h-[92svh] items-center overflow-hidden bg-deep pb-24 pt-28">
      <HeroBackground />
      <div className="relative mx-auto w-full max-w-7xl px-5">
        <div className="max-w-xl">
          <h1 aria-label={headline.join(' ')} className="text-4xl font-extrabold leading-[1.1] sm:text-5xl xl:text-6xl">
            {headline.map((w, i) => <span key={i} aria-hidden="true" className="relative mr-[0.25em] inline-block overflow-hidden align-bottom"><span className="invisible">{w}</span><span data-w className="absolute inset-0">{w}</span></span>)}
          </h1>
          <p data-sub className="mt-6 max-w-xl text-cloud/85">At DataLens, we transform ideas into powerful digital experiences through innovative software products, intelligent systems and technology-driven solutions that help businesses grow.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <span data-cta><Button href="#solutions" className="transition-colors!">Explore Our Solutions</Button></span>
            <span data-cta><Button href="#contact" variant="secondary" className="bg-deep/65 transition-colors!">Talk to Our Team</Button></span>
          </div>
        </div>
      </div>
    </section>
  );
}
