import { CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import Reveal from '../components/ui/Reveal';
import Img from '../components/ui/Img';
import Button from '../components/ui/Button';
import { DotGrid } from '../components/ui/Shapes';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import CTASection from '../components/sections/CTASection';
import { accents } from '../components/cards/accents';
import { programs } from '../data/programs';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Academics() {
  usePageTitle('Academics');
  return (
    <>
      <PageHeader
        title="Academic programs"
        intro="A connected journey from Early Years to Secondary, designed to build knowledge, skills and character at every stage."
        image="photo-1509062522246-3755977927d7"
        crumbs={[{ label: 'Academics' }]}
      />

      {/* Quick jump links */}
      <nav aria-label="Programs" className="sticky top-[68px] z-30 border-b border-slate-100 bg-white/95 backdrop-blur">
        <ul className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 sm:px-8">
          {programs.map((p) => (
            <li key={p.id} className="shrink-0">
              <a href={`#${p.id}`} className="block rounded-full bg-sky px-4 py-2 text-sm font-bold text-royal transition hover:bg-royal hover:text-white">
                {p.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {programs.map((p, i) => {
        const a = accents[p.accent];
        const flip = i % 2 === 1;
        return (
          <Section
            key={p.id}
            id={p.id}
            aria-labelledby={`${p.id}-title`}
            className={`scroll-mt-14 ${i % 2 ? 'bg-sky/50' : ''}`}
            containerClassName="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
          >
            <Reveal className={`relative ${flip ? 'lg:order-2' : ''}`}>
              <DotGrid className={`absolute -top-6 h-28 w-28 ${flip ? '-right-6' : '-left-6'} text-sun`} />
              <div className={`relative overflow-hidden rounded-[2.5rem] ${flip ? 'rounded-tl-[6rem]' : 'rounded-tr-[6rem]'}`}>
                <Img src={p.image} alt={`${p.title} students learning`} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/3] w-full object-cover" />
              </div>
              <span className={`absolute -bottom-6 ${flip ? '-left-4' : '-right-4'} grid size-20 place-items-center rounded-3xl ${a.bg} ${a.iconText} shadow-card`}>
                <p.icon className="size-10" aria-hidden="true" />
              </span>
            </Reveal>

            <div>
              <Reveal as="p" className={`inline-flex rounded-full px-4 py-1.5 text-xs font-bold tracking-wider uppercase ${a.soft} ${a.text}`}>
                {p.ages} · {p.grades}
              </Reveal>
              <Reveal as="h2" id={`${p.id}-title`} delay={80} className="mt-5 font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
                {p.title}
              </Reveal>
              <Reveal as="p" delay={150} className="mt-5 text-lg leading-relaxed text-muted">
                {p.details}
              </Reveal>
              <Reveal as="ul" delay={200} className="mt-8 grid gap-3 sm:grid-cols-2">
                {p.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 font-semibold text-navy">
                    <CheckCircle2 className={`mt-0.5 size-5 shrink-0 ${a.text}`} aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </Reveal>
              <Reveal delay={250} className="mt-9 flex flex-wrap gap-3">
                <Button to="/admissions#apply" variant="sun" withArrow>
                  Apply for {p.title.split(' /')[0]}
                </Button>
                <Button to="/contact" variant="outline">
                  Ask a question
                </Button>
              </Reveal>
            </div>
          </Section>
        );
      })}

      <WhyChooseUs />
      <CTASection />
    </>
  );
}
