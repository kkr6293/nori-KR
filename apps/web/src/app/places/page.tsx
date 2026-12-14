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
      title="Places to visit"
      description="Sights, landmarks and cultural venues across Korea."
      searchParams={searchParams}
    />
  );
}
