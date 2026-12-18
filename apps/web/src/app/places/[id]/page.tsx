import type { Metadata } from 'next';
import { DetailPage } from '@/features/contents/DetailPage';
import { contentMetadata } from '@/features/contents/metadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return contentMetadata('PLACE', id);
}

export default function PlaceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <DetailPage category="PLACE" params={params} />;
}
