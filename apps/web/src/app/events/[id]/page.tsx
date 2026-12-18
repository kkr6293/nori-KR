import type { Metadata } from 'next';
import { DetailPage } from '@/features/contents/DetailPage';
import { contentMetadata } from '@/features/contents/metadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return contentMetadata('EVENT', id);
}

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <DetailPage category="EVENT" params={params} />;
}
