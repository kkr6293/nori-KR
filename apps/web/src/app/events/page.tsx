import type { Metadata } from 'next';
import { ListPage, type SearchParams } from '@/features/contents/ListPage';

export const metadata: Metadata = {
  title: 'Festivals',
  description:
    'Festivals and events across Korea. Filter by region and dates to plan your trip.',
  alternates: { canonical: '/events' },
};

export default function EventsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <ListPage
      category="EVENT"
      basePath="/events"
      eyebrow="Festival Collection"
      heading={['Discover Korea’s seasons,', 'one festival at a time']}
      description="Explore festivals and events across the country, from glowing winter lights to New Year sunrises. Filter by region and dates to find the one that fits your trip."
      searchParams={searchParams}
    />
  );
}
