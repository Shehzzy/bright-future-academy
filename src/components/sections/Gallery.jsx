import { useCallback, useState } from 'react';
import { ZoomIn } from 'lucide-react';
import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';
import Lightbox from '../ui/Lightbox';
import { gallery, galleryCategories } from '../../data/campusLife';

/** Filterable photo gallery with lightbox. */
export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [index, setIndex] = useState(null);
  const items = filter === 'All' ? gallery : gallery.filter((g) => g.category === filter);
  const close = useCallback(() => setIndex(null), []);

  return (
    <Section id="gallery" aria-labelledby="gallery-title">
      <SectionTitle id="gallery-title" align="center" eyebrow="Photo gallery" title="A look around our campus" highlight="our campus" />

      <div role="group" aria-label="Filter photos" className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 sm:justify-center">
        {galleryCategories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              setFilter(c);
              setIndex(null);
            }}
            aria-pressed={filter === c}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition-all focus-visible:outline-3 focus-visible:outline-sun ${
              filter === c ? 'bg-royal text-white shadow-pop' : 'bg-sky text-royal hover:bg-royal/15'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {items.length} photos
      </p>

      <ul key={filter} className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {items.map((g, i) => (
          <Reveal as="li" key={g.label} delay={(i % 3) * 80} className="mb-5 break-inside-avoid">
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`View photo: ${g.label}`}
              className="group relative block w-full overflow-hidden rounded-3xl focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-sun"
            >
              <Img
                src={g.image}
                alt={g.label}
                width={800}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${i % 3 === 1 ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}
              />
              <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-navy/80 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="text-left">
                  <span className="block text-xs font-bold text-sun uppercase">{g.category}</span>
                  <span className="font-display text-lg font-bold text-white">{g.label}</span>
                </span>
                <span className="grid size-10 place-items-center rounded-full bg-white text-navy">
                  <ZoomIn className="size-5" aria-hidden="true" />
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </ul>

      <Lightbox items={items} index={index} onChange={setIndex} onClose={close} />
    </Section>
  );
}
