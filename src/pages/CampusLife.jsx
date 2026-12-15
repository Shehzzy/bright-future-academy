import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import SectionTitle from '../components/ui/SectionTitle';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';
import CampusLifeSection from '../components/sections/CampusLifeSection';
import Gallery from '../components/sections/Gallery';
import Stats from '../components/sections/Stats';
import CTASection from '../components/sections/CTASection';
import { clubs } from '../data/campusLife';
import { usePageTitle } from '../hooks/usePageTitle';

const chip = ['bg-sky text-royal', 'bg-sun-soft text-[#9a6b00]', 'bg-orange-soft text-[#c24e00]'];

export default function CampusLife() {
  usePageTitle('Campus Life');
  return (
    <>
      <PageHeader
        title="Campus life"
        intro="Sport, science, art, culture and friendship: life at Bright Future is full, joyful and always busy."
        image="photo-1529390079861-591de354faf5"
        crumbs={[{ label: 'Campus Life' }]}
      />
      <CampusLifeSection showButton={false} />
      <Stats />

      <Section aria-labelledby="clubs-title">
        <SectionTitle
          id="clubs-title"
          align="center"
          eyebrow="Clubs & societies"
          eyebrowColor="sun"
          title="Find your passion"
          highlight="passion"
          intro="Every student joins at least one club each term. Here are some of our favourites."
        />
        <Reveal as="ul" delay={150} className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
          {clubs.map((c, i) => (
            <li key={c} className={`rounded-full px-5 py-2.5 font-semibold transition-transform hover:-translate-y-0.5 ${chip[i % 3]}`}>
              {c}
            </li>
          ))}
        </Reveal>
        <Reveal delay={250} className="mt-10 text-center">
          <Button to="/contact" variant="outline">
            Ask about clubs
          </Button>
        </Reveal>
      </Section>

      <Gallery />
      <CTASection />
    </>
  );
}
