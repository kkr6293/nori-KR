import { DetailPage } from '@/features/contents/DetailPage';

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <DetailPage category="EVENT" params={params} />;
}
