import type { Metadata } from 'next';
import { DetailPage } from '@/features/contents/DetailPage';
import { contentMetadata } from '@/features/contents/metadata';
import { getLang } from '@/lib/i18n/server';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return contentMetadata('PLACE', id, await getLang());
}

export default function PlaceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <DetailPage category="PLACE" params={params} />;
}
