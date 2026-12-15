import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Container from './Container';
import Img from './Img';
import { Squiggle, Ring, DotGrid } from './Shapes';

/** Banner at the top of every inner page, with breadcrumb. */
export default function PageHeader({ title, intro, image, crumbs = [] }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy pt-36 pb-20 text-white md:pt-44 md:pb-28">
      {image && (
        <>
          <Img src={image} alt="" width={1600} priority className="absolute inset-0 -z-20 size-full object-cover opacity-30" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
        </>
      )}
      <Ring className="absolute -top-16 -right-16 -z-10 size-64 text-royal/60" />
      <DotGrid className="absolute bottom-6 left-1/2 -z-10 h-24 w-40 text-white/15" />
      <Container>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-white/70">
            <li>
              <Link to="/" className="hover:text-sun">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="size-4" aria-hidden="true" />
                {c.to ? (
                  <Link to={c.to} className="hover:text-sun">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-sun">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-5 max-w-4xl animate-rise font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.05] font-extrabold tracking-tight">
          {title}
        </h1>
        <Squiggle className="mt-5 w-28 text-sun" />
        {intro && <p className="mt-5 max-w-2xl animate-rise text-lg leading-relaxed text-white/80 [animation-delay:150ms]">{intro}</p>}
      </Container>
    </section>
  );
}
