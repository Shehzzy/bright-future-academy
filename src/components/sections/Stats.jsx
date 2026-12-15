import Container from '../ui/Container';
import { Ring, DotGrid } from '../ui/Shapes';
import { useInView } from '../../hooks/useInView';
import { useCountUp } from '../../hooks/useCountUp';
import { stats } from '../../data/site';

const tiles = ['bg-royal text-white', 'bg-sun text-navy', 'bg-orange text-white', 'bg-white text-navy'];

function Counter({ stat, start, className }) {
  const n = useCountUp(stat.value, { start });
  return (
    <div className={`relative overflow-hidden rounded-3xl p-7 transition-transform duration-500 hover:-translate-y-1.5 sm:p-9 ${className}`}>
      <Ring className="absolute -right-8 -bottom-8 size-28 opacity-15" />
      <p className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
        <span aria-hidden="true">
          {n.toLocaleString()}
          {stat.suffix}
        </span>
        <span className="sr-only">
          {stat.value.toLocaleString()}
          {stat.suffix}
        </span>
      </p>
      <p className="mt-2 font-semibold opacity-85">{stat.label}</p>
    </div>
  );
}

/** Animated counters. Figures live in data/site.js (demonstration content). */
export default function Stats() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <section aria-label="School statistics" className="relative isolate overflow-hidden bg-navy py-20 md:py-24">
      <DotGrid className="absolute top-8 left-8 -z-10 h-32 w-48 text-white/10" />
      <Ring className="absolute -top-20 -right-20 -z-10 size-72 text-royal/40" />
      <Container>
        <div ref={ref} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Counter key={s.label} stat={s} start={inView} className={tiles[i]} />
          ))}
        </div>
      </Container>
    </section>
  );
}
