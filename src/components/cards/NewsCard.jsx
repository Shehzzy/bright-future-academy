import { Link } from 'react-router-dom';
import { CalendarDays, ArrowRight } from 'lucide-react';
import Img from '../ui/Img';
import { formatDate } from '../../lib/format';

const categoryColor = {
  Sports: 'bg-orange text-white',
  Academics: 'bg-royal text-white',
  Culture: 'bg-sun text-navy',
  Announcements: 'bg-navy text-white',
  Events: 'bg-sun text-navy',
  Achievements: 'bg-royal text-white',
};

export default function NewsCard({ item, featured = false }) {
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 border-slate-100 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-royal/30 hover:shadow-card ${
        featured ? 'lg:flex-row' : ''
      }`}
    >
      <div className={`relative overflow-hidden ${featured ? 'aspect-[16/10] lg:aspect-auto lg:min-h-[380px] lg:w-1/2' : 'aspect-[16/10]'}`}>
        <Img
          src={item.image}
          alt=""
          width={featured ? 1000 : 700}
          sizes={featured ? '(min-width: 1024px) 40vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105 lg:absolute lg:inset-0"
        />
        <span className={`absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-bold ${categoryColor[item.category] || 'bg-white text-navy'}`}>
          {item.category}
        </span>
      </div>
      <div className={`flex flex-1 flex-col p-6 ${featured ? 'lg:p-10' : ''}`}>
        <p className="flex items-center gap-2 text-sm font-semibold text-muted">
          <CalendarDays className="size-4 text-orange" aria-hidden="true" />
          <time dateTime={item.date}>{formatDate(item.date)}</time>
        </p>
        <h3 className={`mt-3 font-display leading-snug font-bold text-navy transition-colors group-hover:text-royal ${featured ? 'text-3xl' : 'text-xl'}`}>
          {item.title}
        </h3>
        <p className="mt-3 flex-1 leading-relaxed text-muted">{item.excerpt}</p>
        <Link
          to={`/news/${item.slug}`}
          className="mt-6 inline-flex items-center gap-2 self-start font-display text-sm font-bold tracking-wide text-royal uppercase after:absolute after:inset-0 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-sun"
          aria-label={`Read more: ${item.title}`}
        >
          Read more
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
