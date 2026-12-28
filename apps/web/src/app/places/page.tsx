import type { Metadata } from 'next';
import { ListPage, type SearchParams } from '@/features/contents/ListPage';
import { getT } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return {
    title: t('여행'),
    description: t('궁궐과 해변부터 박물관, 동네 명소까지 전국의 여행지.'),
    alternates: { canonical: '/places' },
  };
}

export default async function PlacesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const t = await getT();
  return (
    <ListPage
      category="PLACE"
      basePath="/places"
      eyebrow={t('여행지 모음')}
      heading={[t('떠날 만한 곳을'), t('찾아보세요')]}
      description={t(
        '전국의 명소와 문화 공간을 둘러보세요. 지역으로 골라 여행 동선에 맞는 곳을 찾을 수 있습니다.',
      )}
      searchParams={searchParams}
    />
  );
}
