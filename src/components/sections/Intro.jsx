import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';
import Button from '../ui/Button';
import { Ring, DotGrid } from '../ui/Shapes';
import { intro, school } from '../../data/site';

const pointColors = ['bg-royal text-white', 'bg-sun text-navy', 'bg-orange text-white', 'bg-navy text-sun', 'bg-royal text-white'];

export default function Intro({ showButton = true }) {
  const years = new Date().getFullYear() - school.founded;

  return (
    <Section aria-labelledby="intro-title" containerClassName="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
      {/* Photos */}
      <Reveal className="relative">
        <DotGrid className="absolute -top-6 -left-6 h-28 w-28 text-sun" />
        <div className="relative grid grid-cols-[1.4fr_1fr] gap-4">
          <div className="overflow-hidden rounded-[2rem] rounded-bl-[5rem]">
            <Img
              src={intro.image}
              alt="Teacher guiding students during a classroom activity"
              sizes="(min-width: 1024px) 30vw, 60vw"
              className="aspect-[3/4] size-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="flex flex-col gap-4 pt-14">
            <div className="overflow-hidden rounded-[2rem] rounded-tr-[4rem]">
              <Img
                src={intro.secondaryImage}
                alt="Students carrying out a science experiment"
                width={600}
                sizes="(min-width: 1024px) 20vw, 40vw"
                className="aspect-square size-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="rounded-[2rem] bg-royal p-6 text-white">
              <p className="font-display text-5xl font-extrabold">{years}+</p>
              <p className="mt-1 text-sm font-semibold text-white/80">Years shaping bright futures</p>
            </div>
          </div>
        </div>
        <Ring className="absolute -right-6 -bottom-6 -z-10 size-28 text-orange/30" />
      </Reveal>

      {/* Copy */}
      <div>
        <SectionTitle id="intro-title" eyebrow="Welcome to Bright Future" eyebrowColor="orange" title={intro.title} highlight="A foundation" />
        {intro.body.map((p, i) => (
          <Reveal as="p" key={i} delay={150 + i * 80} className="mt-5 text-lg leading-relaxed text-muted">
            {p}
          </Reveal>
        ))}
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {intro.points.map(({ icon: Icon, text }, i) => (
            <Reveal as="li" key={text} delay={i * 70} className="flex items-center gap-3 rounded-2xl border-2 border-slate-100 p-3 font-semibold text-navy transition-colors hover:border-royal/30">
              <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${pointColors[i]}`}>
                <Icon className="size-5" aria-hidden="true" />
              </span>
              {text}
            </Reveal>
          ))}
        </ul>
        {showButton && (
          <Reveal delay={200} className="mt-10">
            <Button to="/about" withArrow>
              Read more
            </Button>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
