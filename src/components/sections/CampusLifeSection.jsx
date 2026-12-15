import { useState } from 'react';
import { Expand } from 'lucide-react';
import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';
import Button from '../ui/Button';
import Lightbox from '../ui/Lightbox';
import { experiences } from '../../data/campusLife';

const spans = ['lg:col-span-2 lg:row-span-2', '', '', '', 'lg:col-span-2', ''];
const iconBg = ['bg-sun text-navy', 'bg-royal text-white', 'bg-orange text-white'];

export default function CampusLifeSection({ showButton = true }) {
  const [index, setIndex] = useState(null);

  return (
    <Section aria-labelledby="campus-title" className="bg-sky/60">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionTitle
          id="campus-title"
          eyebrow="Campus life"
          eyebrowColor="orange"
          title={['Learning happens', 'beyond the classroom.']}
          highlight="beyond"
        />
        {showButton && (
          <Reveal delay={200}>
            <Button to="/campus-life" variant="outline" withArrow>
              Explore campus life
            </Button>
          </Reveal>
        )}
      </div>

      <ul className="mt-14 grid auto-rows-[280px] gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[250px]">
        {experiences.map((x, i) => (
          <Reveal as="li" key={x.title} delay={(i % 4) * 80} className={spans[i]}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${x.title}: ${x.text} View photo.`}
              className="group relative block size-full overflow-hidden rounded-3xl text-left focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-sun"
            >
              <Img
                src={x.image}
                alt=""
                width={900}
                sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/30 to-transparent transition-opacity duration-500" />
              <span aria-hidden="true" className="absolute inset-0 bg-royal/0 transition-colors duration-500 group-hover:bg-royal/35" />
              <span className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className={`mb-3 inline-grid size-11 place-items-center rounded-xl ${iconBg[i % 3]}`}>
                  <x.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="block font-display text-2xl font-bold">{x.title}</span>
                <span className="grid transition-all duration-500 lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr] lg:group-focus-visible:grid-rows-[1fr]">
                  <span className="overflow-hidden">
                    <span className="mt-2 block max-w-sm text-sm leading-relaxed text-white/85">{x.text}</span>
                  </span>
                </span>
              </span>
              <span
                aria-hidden="true"
                className="absolute top-5 right-5 grid size-10 scale-75 place-items-center rounded-full bg-white text-navy opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
              >
                <Expand className="size-4" />
              </span>
            </button>
          </Reveal>
        ))}
      </ul>

      <Lightbox items={experiences} index={index} onChange={setIndex} onClose={() => setIndex(null)} />
    </Section>
  );
}
