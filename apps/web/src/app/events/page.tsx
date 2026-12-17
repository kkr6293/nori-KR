import { ListPage, type SearchParams } from '@/features/contents/ListPage';

export default function EventsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <ListPage
      category="EVENT"
      basePath="/events"
      title="Events in Korea"
      description="Festivals, performances and exhibitions happening around the country."
      searchParams={searchParams}
    />
  );
}
