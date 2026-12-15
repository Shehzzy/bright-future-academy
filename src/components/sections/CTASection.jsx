import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import { Ring, DotGrid, Squiggle, Triangle, Plus } from '../ui/Shapes';

export default function CTASection() {
  return (
    <section aria-labelledby="cta-title" className="px-3 py-10 sm:px-6">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-royal">
        <Ring className="absolute -top-24 -left-24 -z-10 size-80 text-white/10" />
        <span aria-hidden="true" className="absolute -right-24 -bottom-32 -z-10 size-96 rounded-full bg-sun" />
        <span aria-hidden="true" className="absolute right-40 -bottom-10 -z-10 size-40 rounded-full bg-orange" />
        <DotGrid className="absolute top-10 right-10 -z-10 h-24 w-40 text-white/20" />
        <Triangle className="absolute top-16 left-[12%] -z-10 hidden size-9 animate-float text-sun md:block" />
        <Plus className="absolute bottom-16 left-[30%] -z-10 hidden size-7 animate-float-slow text-orange md:block" />

        <Container className="py-20 md:py-28">
          <div className="max-w-3xl text-white">
            <Reveal as="h2" id="cta-title" className="font-display text-[clamp(2.2rem,5.4vw,4.2rem)] leading-[1.05] font-extrabold tracking-tight uppercase">
              Every great journey starts with a <span className="text-sun">first step.</span>
            </Reveal>
            <Squiggle className="mt-6 w-28 text-sun" />
            <Reveal as="p" delay={120} className="mt-6 max-w-xl text-lg text-white/85 sm:text-xl">
              Give your child the opportunity to learn, explore, create and achieve.
            </Reveal>
            <Reveal delay={220} className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button to="/admissions#apply" size="lg" variant="sun" withArrow>
                Apply for admission
              </Button>
              <Button to="/contact" size="lg" variant="outline-light">
                Contact our school
              </Button>
            </Reveal>
          </div>
        </Container>
      </div>
    </section>
  );
}
