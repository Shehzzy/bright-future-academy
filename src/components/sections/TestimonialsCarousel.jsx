import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import TestimonialCard from '../cards/TestimonialCard';
import { testimonials } from '../../data/testimonials';

const AUTOPLAY_MS = 6000;

/**
 * Scroll-snap carousel: swipe, buttons, dots and arrow keys.
 * Autoplay pauses on hover/focus, can be stopped, and is off for reduced motion.
 */
export default function TestimonialsCarousel() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;

  const goTo = useCallback(
    (i) => {
      const track = trackRef.current;
      if (!track) return;
      const target = track.children[((i % n) + n) % n];
      track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    },
    [n],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(Number(en.target.dataset.index))),
      { root: track, threshold: 0.6 },
    );
    [...track.children].forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => goTo(active + 1), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [playing, paused, active, goTo]);

  const btn =
    'grid size-12 place-items-center rounded-2xl bg-white text-royal shadow-card transition hover:bg-royal hover:text-white focus-visible:outline-3 focus-visible:outline-sun';

  return (
    <Section aria-labelledby="testimonials-title" className="overflow-hidden">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-2/3 bg-gradient-to-b from-sun-soft/60 to-transparent" />
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionTitle id="testimonials-title" eyebrow="Testimonials" eyebrowColor="sun" title="Loved by parents and students" highlight="parents and students" />
        <Reveal delay={200} className="flex gap-3">
          <button type="button" className={btn} onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause automatic rotation' : 'Play automatic rotation'}>
            {playing ? <Pause className="size-5" aria-hidden="true" /> : <Play className="size-5" aria-hidden="true" />}
          </button>
          <button type="button" className={btn} onClick={() => goTo(active - 1)} aria-label="Previous testimonial">
            <ChevronLeft className="size-6" aria-hidden="true" />
          </button>
          <button type="button" className={btn} onClick={() => goTo(active + 1)} aria-label="Next testimonial">
            <ChevronRight className="size-6" aria-hidden="true" />
          </button>
        </Reveal>
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Testimonials"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <ul
          ref={trackRef}
          tabIndex={0}
          aria-label="Use left and right arrow keys to browse"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              goTo(active + 1);
            }
            if (e.key === 'ArrowLeft') {
              e.preventDefault();
              goTo(active - 1);
            }
          }}
          className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-1 pt-6 pb-10 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-sun"
        >
          {testimonials.map((t, i) => (
            <li
              key={t.name}
              data-index={i}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}`}
              className="w-[88%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <TestimonialCard item={t} />
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-center gap-1">
        {testimonials.map((t, i) => (
          <button
            key={t.name}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show testimonial ${i + 1}`}
            aria-current={active === i ? 'true' : undefined}
            className="grid h-11 place-items-center px-1 focus-visible:outline-3 focus-visible:outline-sun"
          >
            <span className={`block h-2.5 rounded-full transition-all duration-500 ${active === i ? 'w-9 bg-royal' : 'w-2.5 bg-slate-300'}`} />
          </button>
        ))}
      </div>
    </Section>
  );
}
