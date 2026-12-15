import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import { admissionSteps } from '../../data/site';

const colors = ['bg-royal text-white', 'bg-sun text-navy', 'bg-orange text-white', 'bg-navy text-sun'];

/**
 * Four-step admission journey. On the Admissions page the APPLY NOW button
 * jumps to the form on the same page (#apply).
 */
export default function AdmissionSteps({ id = 'process', applyTo = '/admissions#apply' }) {
  return (
    <Section id={id} aria-labelledby={`${id}-title`} className="overflow-hidden">
      <div aria-hidden="true" className="absolute top-0 right-0 -z-10 h-full w-1/2 bg-gradient-to-l from-sun-soft/70 to-transparent" />
      <SectionTitle
        id={`${id}-title`}
        align="center"
        eyebrow="Admissions 2027–28"
        eyebrowColor="sun"
        title="Take the first step towards a brighter future."
        highlight="brighter future."
        intro="Joining Bright Future Academy is simple. Our admissions team will guide you at every step."
      />

      <ol className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Connector line on desktop */}
        <span aria-hidden="true" className="absolute top-10 right-[12%] left-[12%] hidden border-t-[3px] border-dashed border-royal/25 lg:block" />
        {admissionSteps.map(({ icon: Icon, title, text }, i) => (
          <Reveal as="li" key={title} delay={i * 120} className="relative text-center">
            <span className={`relative mx-auto grid size-20 place-items-center rounded-3xl ${colors[i]} shadow-card transition-transform duration-500 hover:rotate-[-6deg]`}>
              <Icon className="size-9" aria-hidden="true" />
              <span className="absolute -top-2 -right-2 grid size-8 place-items-center rounded-full border-4 border-white bg-white font-display text-sm font-extrabold text-navy shadow">
                {i + 1}
              </span>
            </span>
            <h3 className="mt-6 font-display text-xl font-bold text-navy">{title}</h3>
            <p className="mx-auto mt-2 max-w-[260px] leading-relaxed text-muted">{text}</p>
          </Reveal>
        ))}
      </ol>

      <Reveal delay={300} className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button to={applyTo} size="lg" variant="sun" withArrow>
          Apply now
        </Button>
        <Button to="/contact" size="lg" variant="outline">
          Book a campus tour
        </Button>
      </Reveal>
    </Section>
  );
}
