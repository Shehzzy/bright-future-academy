import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import ProgramCard from '../cards/ProgramCard';
import { programs } from '../../data/programs';

export default function ProgramsSection() {
  return (
    <Section aria-labelledby="programs-title" className="bg-sky/60">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionTitle
          id="programs-title"
          eyebrow="Academic programs"
          title="A path for every stage of learning"
          highlight="every stage"
          intro="From first words to final exams, each stage builds on the last with the right balance of care, challenge and fun."
        />
        <Reveal delay={200}>
          <Button to="/academics" variant="outline" withArrow>
            All academics
          </Button>
        </Reveal>
      </div>
      <ul className="mt-14 grid gap-7 sm:grid-cols-2 xl:grid-cols-4">
        {programs.map((p, i) => (
          <Reveal as="li" key={p.id} delay={i * 100}>
            <ProgramCard program={p} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
