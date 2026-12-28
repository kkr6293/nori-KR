import type { Metadata } from 'next';
import { ListPage, type SearchParams } from '@/features/contents/ListPage';
import { getT } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return {
    title: t('맛집'),
    description: t(
      '전국의 음식점. 지역으로 골라 여행 동선에 맞는 곳을 찾아보세요.',
    ),
    alternates: { canonical: '/food' },
  };
}

export default async function FoodPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const t = await getT();
  return (
    <ListPage
      category="FOOD"
      basePath="/food"
      eyebrow={t('맛집 모음')}
      heading={[t('여행길에 들를'), t('맛집을 찾아보세요')]}
      description={t(
        '전국의 음식점을 둘러보세요. 지역으로 골라 여행 동선에 맞는 곳을 찾을 수 있습니다.',
      )}
      searchParams={searchParams}
    />
  );
}
