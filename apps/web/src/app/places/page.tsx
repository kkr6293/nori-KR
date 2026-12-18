import { ListPage, type SearchParams } from '@/features/contents/ListPage';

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
