import { useMemo, useState } from 'react';
import { CalendarClock, Inbox } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import Reveal from '../components/ui/Reveal';
import NewsCard from '../components/cards/NewsCard';
import { CardSkeleton, ErrorState, LoadingStatus } from '../components/ui/AsyncStates';
import { useAsync } from '../hooks/useAsync';
import { usePageTitle } from '../hooks/usePageTitle';
import { fetchNews } from '../lib/api';
import { formatDate } from '../lib/format';
import { newsCategories } from '../data/events';

/** Today's date as YYYY-MM-DD in local time. */
function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function News() {
  usePageTitle('News & Events');
  const { data, error, loading, reload } = useAsync(fetchNews);
  const [filter, setFilter] = useState('All');

  const items = useMemo(() => (data ? (filter === 'All' ? data : data.filter((d) => d.category === filter)) : []), [data, filter]);
  const upcoming = useMemo(() => (data ? data.filter((d) => d.date >= today()).sort((a, b) => a.date.localeCompare(b.date)) : []), [data]);
  const [featured, ...rest] = items;

  return (
    <>
      <PageHeader
        title="News & events"
        intro="Celebrations, achievements and announcements from around the school."
        image="photo-1523050854058-8df90110c9f1"
        crumbs={[{ label: 'News & Events' }]}
      />

      <Section aria-label="All news">
        {upcoming.length > 0 && (
          <Reveal className="mb-12 flex flex-col gap-4 rounded-3xl bg-sun-soft p-6 sm:flex-row sm:items-center">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sun text-navy">
              <CalendarClock className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#9a6b00] uppercase">Coming up</p>
              {upcoming.map((u) => (
                <p key={u.slug} className="font-display text-lg font-bold text-navy">
                  {formatDate(u.date, { weekday: 'long', day: 'numeric', month: 'long' })}: {u.title}
                </p>
              ))}
            </div>
          </Reveal>
        )}

        <div role="group" aria-label="Filter news by category" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5">
          {newsCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition-all focus-visible:outline-3 focus-visible:outline-sun ${
                filter === c ? 'bg-royal text-white shadow-pop' : 'bg-sky text-royal hover:bg-royal/15'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10">
          {loading && (
            <>
              <LoadingStatus label="Loading news" />
              <CardSkeleton count={6} />
            </>
          )}
          {error && <ErrorState message="We couldn’t load the news." onRetry={reload} />}
          {data && items.length === 0 && (
            <p className="flex flex-col items-center gap-3 py-16 text-center text-muted">
              <Inbox className="size-10 text-royal" aria-hidden="true" />
              No articles in this category yet.
            </p>
          )}
          {data && featured && (
            <>
              <p className="sr-only" aria-live="polite">
                Showing {items.length} articles
              </p>
              <Reveal key={`f-${filter}`}>
                <NewsCard item={featured} featured />
              </Reveal>
              {rest.length > 0 && (
                <ul key={filter} className="mt-7 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((item, i) => (
                    <Reveal as="li" key={item.slug} delay={(i % 3) * 90}>
                      <NewsCard item={item} />
                    </Reveal>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
      </Section>
    </>
  );
}
