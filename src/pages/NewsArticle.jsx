import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Clock, Tag } from 'lucide-react';
import Container from '../components/ui/Container';
import Img from '../components/ui/Img';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import NewsCard from '../components/cards/NewsCard';
import { ErrorState } from '../components/ui/AsyncStates';
import { useAsync } from '../hooks/useAsync';
import { usePageTitle } from '../hooks/usePageTitle';
import { fetchNewsBySlug } from '../lib/api';
import { formatDate, readingTime } from '../lib/format';
import { events } from '../data/events';
import NotFound from './NotFound';

export default function NewsArticle() {
  const { slug } = useParams();
  const load = useCallback(() => fetchNewsBySlug(slug), [slug]);
  const { data: article, error, loading, reload } = useAsync(load, [load]);
  usePageTitle(article?.title || 'News');

  if (error?.status === 404) return <NotFound />;

  const related = article ? events.filter((e) => e.slug !== article.slug).slice(0, 3) : [];

  return (
    <article className="pt-32 pb-20 md:pt-40">
      <Container className="max-w-4xl">
        <Button to="/news" variant="outline" size="sm">
          <ArrowLeft className="size-4" aria-hidden="true" />
          All news
        </Button>

        {loading && (
          <div className="mt-10 space-y-5" role="status" aria-label="Loading article">
            <div className="skeleton h-5 w-40 rounded-full" />
            <div className="skeleton h-12 w-full rounded-2xl" />
            <div className="skeleton aspect-[16/9] w-full rounded-[2rem]" />
            <div className="skeleton h-4 w-full rounded-full" />
            <div className="skeleton h-4 w-5/6 rounded-full" />
          </div>
        )}

        {error && error.status !== 404 && (
          <div className="mt-10">
            <ErrorState message="We couldn’t load this article." onRetry={reload} />
          </div>
        )}

        {article && (
          <>
            <header className="mt-10">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-muted">
                <li className="flex items-center gap-1.5">
                  <Tag className="size-4 text-orange" aria-hidden="true" />
                  {article.category}
                </li>
                <li className="flex items-center gap-1.5">
                  <CalendarDays className="size-4 text-orange" aria-hidden="true" />
                  <time dateTime={article.date}>{formatDate(article.date, { day: 'numeric', month: 'long', year: 'numeric' })}</time>
                </li>
                <li className="flex items-center gap-1.5">
                  <Clock className="size-4 text-orange" aria-hidden="true" />
                  {readingTime(article.body)}
                </li>
              </ul>
              <h1 className="mt-5 animate-rise font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.08] font-extrabold tracking-tight text-navy">
                {article.title}
              </h1>
              <p className="mt-5 text-xl leading-relaxed text-muted">{article.excerpt}</p>
            </header>

            <div className="mt-10 overflow-hidden rounded-[2rem]">
              <Img src={article.image} alt="" width={1400} priority className="aspect-[16/9] w-full object-cover" />
            </div>

            <div className="mx-auto mt-10 max-w-3xl space-y-6 text-lg leading-[1.8] text-ink">
              {article.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </>
        )}
      </Container>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mt-24 bg-sky/60 py-20">
          <Container>
            <h2 id="related-title" className="font-display text-3xl font-extrabold text-navy">
              More from the school
            </h2>
            <ul className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item, i) => (
                <Reveal as="li" key={item.slug} delay={i * 90}>
                  <NewsCard item={item} />
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </article>
  );
}
