import { CheckCircle2, Star } from 'lucide-react';
import Container from '../ui/Container';
import Img from '../ui/Img';
import Button from '../ui/Button';
import { Ring, DotGrid, Squiggle, Triangle, Plus } from '../ui/Shapes';
import { hero, stats } from '../../data/site';

export default function Hero() {
  const [first, second] = hero.badges;

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-gradient-to-b from-sky via-white to-white pt-32 pb-20 md:pt-44 md:pb-28">
      {/* Background shapes */}
      <div aria-hidden="true" className="absolute top-24 -left-40 -z-10 size-[520px] rounded-full bg-sun/25 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-32 bottom-0 -z-10 size-[460px] rounded-full bg-royal/15 blur-3xl" />
      <Plus className="absolute top-40 left-[6%] -z-10 hidden size-7 animate-float text-orange md:block" />
      <Triangle className="absolute bottom-24 left-[45%] -z-10 hidden size-8 rotate-12 animate-float-slow text-royal/70 md:block" />

      <Container className="grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        {/* Copy */}
        <div>
          <p className="inline-flex animate-rise items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-royal shadow-card">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-orange opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-orange" />
            </span>
            {hero.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="mt-7 animate-rise font-display text-[clamp(2.6rem,6.2vw,5rem)] leading-[1.03] font-extrabold tracking-tight text-navy uppercase [animation-delay:120ms]"
          >
            {hero.title[0]} <span className="highlight text-royal">{hero.title[1]}</span>
          </h1>

          <p className="mt-7 max-w-xl animate-rise text-lg leading-relaxed text-muted [animation-delay:240ms] sm:text-xl">{hero.sub}</p>

          <div className="mt-9 flex animate-rise flex-col gap-3 [animation-delay:360ms] sm:flex-row">
            <Button to="/about" size="lg" withArrow>
              Explore our school
            </Button>
            <Button to="/admissions#apply" size="lg" variant="sun">
              Apply for admission
            </Button>
          </div>

          <ul className="mt-10 flex animate-rise flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-ink [animation-delay:480ms]">
            {['Playgroup to Grade 10', 'Matric & O Level', 'Transport available'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 className="size-5 text-royal" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual composition */}
        <div className="relative mx-auto w-full max-w-[560px] animate-rise [animation-delay:200ms]">
          <DotGrid className="absolute -top-6 -right-4 h-32 w-32 text-royal/30" />
          <Ring className="absolute -bottom-8 -left-8 size-36 animate-spin-slow text-sun" />
          <Squiggle className="absolute -top-8 left-10 w-28 text-orange" />

          <div className="relative overflow-hidden rounded-[2.5rem] rounded-tr-[7rem] border-8 border-white shadow-pop">
            <Img
              src={hero.image}
              alt={hero.imageAlt}
              width={1200}
              sizes="(min-width: 1024px) 45vw, 100vw"
              priority
              className="aspect-[4/4.3] w-full object-cover"
            />
          </div>

          <div className="absolute -right-3 -bottom-10 w-[38%] overflow-hidden rounded-3xl border-[6px] border-white shadow-card sm:-right-8">
            <Img src={hero.secondaryImage} alt={hero.secondaryAlt} width={500} sizes="20vw" className="aspect-square w-full object-cover" />
          </div>

          {/* Floating achievement indicators */}
          <div className="absolute top-8 -left-4 flex animate-float items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-card sm:-left-10">
            <span className="grid size-11 place-items-center rounded-xl bg-sun text-navy">
              <first.icon className="size-6" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-display text-xl leading-none font-extrabold text-navy">{first.value}</span>
              <span className="text-xs font-semibold text-muted">{first.label}</span>
            </span>
          </div>

          <div className="absolute top-1/2 -right-2 flex animate-float-slow items-center gap-3 rounded-2xl bg-royal p-3 pr-5 text-white shadow-pop sm:-right-10">
            <span className="grid size-11 place-items-center rounded-xl bg-white/15">
              <second.icon className="size-6" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-display text-xl leading-none font-extrabold">{second.value}</span>
              <span className="text-xs font-semibold text-white/80">{second.label}</span>
            </span>
          </div>

          <div className="absolute bottom-6 left-4 hidden animate-float items-center gap-3 rounded-2xl bg-white/95 p-3 pr-4 shadow-card [animation-delay:1s] sm:flex">
            <span className="flex -space-x-2" aria-hidden="true">
              {['bg-orange', 'bg-royal', 'bg-sun'].map((c) => (
                <span key={c} className={`size-8 rounded-full border-2 border-white ${c}`} />
              ))}
            </span>
            <span>
              <span className="flex items-center gap-1 font-display font-extrabold text-navy">
                {stats[0].value.toLocaleString()}+
                <Star className="size-3.5 fill-sun text-sun" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold text-muted">Happy students</span>
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
