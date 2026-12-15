import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import FacultyCard from '../cards/FacultyCard';
import { faculty } from '../../data/faculty';

/**
 * `limit` shows the first N profiles (leadership first) with a link to the
 * full list on the About page; omit it to show everyone grouped.
 */
export default function FacultySection({ limit, id = 'faculty' }) {
  const leadership = faculty.filter((p) => p.group === 'leadership');
  const teachers = faculty.filter((p) => p.group === 'faculty');
  const preview = limit ? faculty.slice(0, limit) : null;

  const grid = (people, offset = 0) => (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {people.map((p, i) => (
        <Reveal as="li" key={p.name} delay={(i % 4) * 90}>
          <FacultyCard person={p} index={i + offset} />
        </Reveal>
      ))}
    </ul>
  );

  return (
    <Section id={id} aria-labelledby={`${id}-title`}>
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionTitle
          id={`${id}-title`}
          eyebrow="Leadership & faculty"
          title="Meet the people who make it happen"
          highlight="make it happen"
          intro="Experienced, caring and endlessly curious: our leaders and teachers bring out the best in every student."
        />
        {limit && (
          <Reveal delay={200}>
            <Button to="/about#faculty" variant="outline" withArrow>
              Meet the full team
            </Button>
          </Reveal>
        )}
      </div>

      {preview ? (
        <div className="mt-14">{grid(preview)}</div>
      ) : (
        <>
          <h3 className="mt-14 mb-6 font-display text-2xl font-bold text-navy">School leadership</h3>
          {grid(leadership)}
          <h3 className="mt-16 mb-6 font-display text-2xl font-bold text-navy">Senior faculty</h3>
          {grid(teachers, 1)}
        </>
      )}
    </Section>
  );
}
