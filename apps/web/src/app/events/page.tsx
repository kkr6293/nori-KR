import type { Metadata } from 'next';
import { ListPage, type SearchParams } from '@/features/contents/ListPage';
import { getT } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return {
    title: t('축제'),
    description: t(
      '전국의 축제와 행사. 지역과 날짜로 골라 여행을 계획해 보세요.',
    ),
    alternates: { canonical: '/events' },
  };
}

export default async function EventsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const t = await getT();
  return (
    <ListPage
      category="EVENT"
      basePath="/events"
      eyebrow={t('축제 모음')}
      heading={[t('한국의 계절을,'), t('축제로 만나 보세요')]}
      description={t(
        '겨울 빛축제부터 새해 해맞이까지, 전국의 축제와 행사를 둘러보세요. 지역과 날짜로 골라 여행에 맞는 행사를 찾을 수 있습니다.',
      )}
      searchParams={searchParams}
    />
  );
}
