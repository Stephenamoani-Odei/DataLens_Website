import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import Button from './Button.jsx';
import software from '../../assets/hero_software_team.jpg';
import analytics from '../../assets/hero_business_analytics.jpg';
import operations from '../../assets/hero_digital_operations.jpg';
import collaboration from '../../assets/hero_product_collaboration.jpg';

const images = [software, analytics, operations, collaboration];

export default function HeroBackground() {
  const background = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [loaded, setLoaded] = useState([]);
  useEffect(() => {
    // SSR images can finish loading before React attaches their load handlers.
    background.current?.querySelectorAll('img').forEach((image, index) => {
      if (image.complete && image.naturalWidth > 0) {
        setLoaded((current) => current.includes(index) ? current : [...current, index]);
      }
    });
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActive((current) => {
        const next = (current + 1) % images.length;
        return loaded.includes(next) ? next : current;
      });
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, reduced, loaded]);
  useEffect(() => {
    // Restart the drift for the frame that just became visible. The outgoing
    // frame is left alone so it holds its end scale while it fades out.
    const image = background.current?.querySelector(`[data-hero-slide="${active}"]`);
    const animations = image?.getAnimations?.();
    animations?.forEach((animation) => { animation.currentTime = 0; });
  }, [active]);
  return <>
    <div ref={background} aria-hidden="true" data-hero-slideshow data-paused={paused} className="pointer-events-none absolute inset-0">
      {images.map((image, index) => <img key={image} src={image} alt="" loading="eager" fetchPriority={index === 0 ? 'high' : 'auto'}
        onLoad={() => setLoaded((current) => current.includes(index) ? current : [...current, index])}
        data-hero-slide={index} data-active={active === index}
        className={`hero-slide absolute inset-0 h-full w-full object-cover object-[65%_center] transition-opacity duration-[1200ms] motion-reduce:transition-none ${active === index ? 'opacity-100' : 'opacity-0'}`} />)}
      <div className="hero-image-overlay absolute inset-0" />
    </div>
    <div className="absolute bottom-5 right-5 z-10 flex items-center gap-1 bg-deep/70 px-1">
      {images.map((image, index) => <Button key={image} variant="icon" type="button" aria-label={`Show background image ${index + 1}`} aria-pressed={active === index}
        title={`Background image ${index + 1}`} onClick={() => { if (loaded.includes(index)) setActive(index); }}>
        <span className={`h-1.5 w-1.5 rounded-full ${active === index ? 'bg-cyan' : 'bg-cloud/50'}`} />
      </Button>)}
      {!reduced && <Button variant="icon" type="button" aria-label={paused ? 'Play background slideshow' : 'Pause background slideshow'} title={paused ? 'Play background slideshow' : 'Pause background slideshow'}
        onClick={() => setPaused((current) => !current)}>{paused ? <Play size={15} /> : <Pause size={15} />}</Button>}
    </div>
  </>;
}