import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import { features } from '../../data/site';
import { accents } from '../cards/accents';

export default function WhyChooseUs() {
  return (
    <Section aria-labelledby="why-title">
      <SectionTitle
        id="why-title"
        align="center"
        eyebrow="Why choose us"
        eyebrowColor="sun"
        title="Why families choose Bright Future"
        highlight="Bright Future"
        intro="Six reasons parents trust us with the most important years of their children’s lives."
      />
      <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, text, color }, i) => {
          const a = accents[color];
          return (
            <Reveal as="li" key={title} delay={(i % 3) * 100}>
              <article className="group relative h-full overflow-hidden rounded-3xl border-2 border-slate-100 bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-transparent hover:shadow-card">
                <span
                  aria-hidden="true"
                  className={`absolute -top-12 -right-12 size-36 rounded-full ${a.soft} transition-transform duration-700 group-hover:scale-[2.2]`}
                />
                <span className={`relative grid size-16 place-items-center rounded-2xl ${a.bg} ${a.iconText} transition-transform duration-500 group-hover:rotate-[-8deg]`}>
                  <Icon className="size-8" aria-hidden="true" />
                </span>
                <h3 className="relative mt-7 font-display text-xl font-bold text-navy">{title}</h3>
                <p className="relative mt-3 leading-relaxed text-muted">{text}</p>
              </article>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
