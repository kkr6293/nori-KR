import { DetailPage } from '@/features/contents/DetailPage';

export default function PlaceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <DetailPage category="PLACE" params={params} />;
}
