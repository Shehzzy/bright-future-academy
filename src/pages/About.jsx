import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import SectionTitle from '../components/ui/SectionTitle';
import Reveal from '../components/ui/Reveal';
import Intro from '../components/sections/Intro';
import Stats from '../components/sections/Stats';
import FacultySection from '../components/sections/FacultySection';
import CTASection from '../components/sections/CTASection';
import { missionVision, milestones } from '../data/site';
import { usePageTitle } from '../hooks/usePageTitle';

const cardColors = ['bg-royal text-white', 'bg-sun text-navy', 'bg-orange text-white'];

export default function About() {
  usePageTitle('About Us');
  return (
    <>
      <PageHeader
        title="About Bright Future Academy"
        intro="For over two decades we have helped children grow into confident, capable and kind young people."
        image="photo-1580582932707-520aed937b7b"
        crumbs={[{ label: 'About Us' }]}
      />
      <Intro showButton={false} />

      <Section aria-labelledby="mv-title" className="bg-sky/60">
        <SectionTitle id="mv-title" align="center" eyebrow="What guides us" title="Mission, vision & values" highlight="values" />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {missionVision.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 100} className="rounded-3xl bg-white p-8 shadow-card transition-transform duration-500 hover:-translate-y-1.5">
              <span className={`grid size-16 place-items-center rounded-2xl ${cardColors[i]}`}>
                <Icon className="size-8" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-navy">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="history-title">
        <SectionTitle id="history-title" eyebrow="Our journey" eyebrowColor="orange" title="25 years of growing together" highlight="growing together" />
        <ol className="relative mt-14 space-y-8 border-l-4 border-dashed border-royal/20 pl-8 md:ml-4">
          {milestones.map((m, i) => (
            <Reveal as="li" key={m.year} delay={i * 80} className="relative">
              <span aria-hidden="true" className={`absolute top-1.5 -left-[46px] size-6 rounded-full border-4 border-white ${cardColors[i % 3].split(' ')[0]} shadow`} />
              <p className="font-display text-3xl font-extrabold text-royal">{m.year}</p>
              <p className="mt-1 max-w-xl text-lg text-ink">{m.text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Stats />
      <FacultySection id="faculty" />
      <CTASection />
    </>
  );
}
