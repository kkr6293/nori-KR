import { Hero } from '@/features/home/Hero';
import { ListPage, type SearchParams } from '@/features/contents/ListPage';

export default function EventsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <>
      <Hero />
      <ListPage
        category="EVENT"
        basePath="/"
        title="Events in Korea"
        description="Festivals, performances and exhibitions happening around the country."
        searchParams={searchParams}
      />
    </>
  );
}
