import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import { Ring, Squiggle } from '../components/ui/Shapes';
import { usePageTitle } from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <section className="relative isolate overflow-hidden bg-sky/60 pt-40 pb-28">
      <Ring className="absolute -top-20 -right-20 -z-10 size-72 text-sun/50" />
      <Container className="text-center">
        <p className="font-display text-[clamp(6rem,20vw,12rem)] leading-none font-extrabold text-royal">404</p>
        <Squiggle className="mx-auto mt-2 w-28 text-orange" />
        <h1 className="mt-6 font-display text-3xl font-extrabold text-navy sm:text-4xl">Oops! This page skipped class.</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted">The page you are looking for doesn’t exist or may have moved.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/" withArrow>
            Back to home
          </Button>
          <Button to="/contact" variant="outline">
            Contact us
          </Button>
        </div>
      </Container>
    </section>
  );
}
