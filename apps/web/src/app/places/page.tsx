import type { Metadata } from 'next';
import { ListPage, type SearchParams } from '@/features/contents/ListPage';

export const metadata: Metadata = {
  title: 'Travel',
  description:
    'Places to visit across Korea, from palaces and beaches to museums and local sights.',
  alternates: { canonical: '/places' },
};

export default function PlacesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <ListPage
      category="PLACE"
      basePath="/places"
      eyebrow="Travel Collection"
      heading={['Find places worth', 'the journey']}
      description="Explore sights, landmarks and cultural venues across the country. Filter by region to find places that fit your route."
      searchParams={searchParams}
    />
  );
}
