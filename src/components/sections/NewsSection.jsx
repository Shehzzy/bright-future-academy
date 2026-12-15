import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import NewsCard from '../cards/NewsCard';
import { CardSkeleton, ErrorState, LoadingStatus } from '../ui/AsyncStates';
import { useAsync } from '../../hooks/useAsync';
import { fetchNews } from '../../lib/api';

/** Latest news preview for the homepage (loads through the mock API). */
export default function NewsSection({ count = 3 }) {
  const { data, error, loading, reload } = useAsync(fetchNews);

  return (
    <Section aria-labelledby="news-title" className="bg-sky/60">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionTitle id="news-title" eyebrow="News & events" title="What’s happening at school" highlight="happening" />
        <Reveal delay={200}>
          <Button to="/news" withArrow>
            View all news
          </Button>
        </Reveal>
      </div>

      <div className="mt-14">
        {loading && (
          <>
            <LoadingStatus label="Loading latest news" />
            <CardSkeleton count={count} />
          </>
        )}
        {error && <ErrorState message="We couldn’t load the latest news." onRetry={reload} />}
        {data && (
          <ul className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {data.slice(0, count).map((item, i) => (
              <Reveal as="li" key={item.slug} delay={i * 100}>
                <NewsCard item={item} />
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
}
