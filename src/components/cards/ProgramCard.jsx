import { Link } from 'react-router-dom';
import { ArrowRight, Users } from 'lucide-react';
import Img from '../ui/Img';
import { accents } from './accents';

export default function ProgramCard({ program }) {
  const a = accents[program.accent];
  const Icon = program.icon;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 border-slate-100 bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-card ${a.ring}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Img
          src={program.image}
          alt=""
          width={700}
          sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <span className={`absolute top-4 left-4 rounded-full ${a.soft} px-3 py-1 text-xs font-bold ${a.text}`}>{program.ages}</span>
      </div>

      <div className="relative flex flex-1 flex-col p-6 pt-8">
        {/* Icon tile overlapping the photo */}
        <span
          aria-hidden="true"
          className={`absolute -top-7 right-5 grid size-14 place-items-center rounded-2xl ${a.bg} ${a.iconText} shadow-card transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110`}
        >
          <Icon className="size-7" />
        </span>
        <h3 className="font-display text-2xl leading-tight font-bold text-navy">{program.title}</h3>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-muted">
          <Users className="size-4" aria-hidden="true" />
          {program.grades}
        </p>
        <p className="mt-4 flex-1 leading-relaxed text-muted">{program.short}</p>
        <Link
          to={`/academics#${program.id}`}
          className={`mt-6 inline-flex items-center gap-2 self-start rounded-full font-display text-sm font-bold tracking-wide uppercase ${a.text} after:absolute after:inset-0 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-sun`}
          aria-label={`Learn more about ${program.title}`}
        >
          Learn more
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
