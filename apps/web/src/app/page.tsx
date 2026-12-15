import { Suspense } from 'react';
import { HeroBanner, HeroSkeleton } from '@/features/home/HeroBanner';
import { ListPage, type SearchParams } from '@/features/contents/ListPage';

export default function EventsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <>
      {/* 배너는 요청 시점에 행사를 불러오므로 Suspense 안쪽에서 읽는다. */}
      <Suspense fallback={<HeroSkeleton />}>
        <HeroBanner />
      </Suspense>
      <ListPage
        category="EVENT"
        basePath="/"
        title="Events in Korea"
        description="Festivals, performances and exhibitions happening around the country."
        searchParams={searchParams}
      />
    </>
  );
}
