import { Suspense } from 'react';
import { fetchContents } from '@/features/contents/api';
import type { ContentCategory } from '@/gql/graphql';
import { LIST_PATH } from '@/lib/content-path';
import { getT } from '@/lib/i18n/server';
import { BestCarousel } from './BestCarousel';
import { BestPanel } from './BestPanel';
import { skeleton } from './BestPanel.css';
import * as styles from './BestSection.css';
import { BestTabs } from './BestTabs';

// 오른쪽 목록에 보여 줄 개수
const COUNT = 3;

const TABS: {
  category: ContentCategory;
  label: string;
  title: string;
  emptyText: string;
  // 왼쪽 큰 사진으로 쓸 콘텐츠. 앞쪽 항목은 글자가 많은 포스터라 크게 쓰기 어려워 풍경·음식 사진을 직접 골랐다.
  // 목록 첫 페이지에 없으면(행사 종료 등) 맨 앞 항목을 쓴다.
  featuredId: number;
}[] = [
  {
    category: 'EVENT',
    label: '축제',
    title: '일부러 찾아갈 만한 축제',
    emptyText: '지금 진행 중인 축제가 없습니다.',
    featuredId: 15795,
  },
  {
    category: 'PLACE',
    label: '여행지',
    title: '가 볼 만한 여행지',
    emptyText: '아직 보여 줄 여행지가 없습니다.',
    featuredId: 2636,
  },
  {
    category: 'FOOD',
    label: '맛집',
    title: '여행길에 들를 만한 맛집',
    emptyText: '아직 보여 줄 맛집이 없습니다.',
    featuredId: 26668,
  },
];

// 메인의 "베스트" 섹션. 제목 아래에서 축제·여행지·맛집을 골라 본다.
// 인기·조회 데이터가 아직 없어서 지금은 목록 정렬 그대로 앞쪽을 보여 준다
// (행사는 진행 중인 것, 여행지·맛집은 이미지가 있는 것 우선).
export async function BestSection() {
  const t = await getT();
  return (
    <section className={styles.section} aria-labelledby="best">
      <BestTabs
        id="best"
        tabs={TABS.map(({ category, label, title, emptyText, featuredId }) => ({
          key: category,
          label: t(label),
          title: t(title),
          href: LIST_PATH[category],
          panel: (
            <Suspense fallback={<div className={skeleton} aria-hidden />}>
              <BestList
                category={category}
                emptyText={t(emptyText)}
                featuredId={featuredId}
              />
            </Suspense>
          ),
        }))}
      />
    </section>
  );
}

async function BestList({
  category,
  emptyText,
  featuredId,
}: {
  category: ContentCategory;
  emptyText: string;
  featuredId: number;
}) {
  const t = await getT();
  let items;
  try {
    items = (
      await fetchContents({
        category,
        status: category === 'EVENT' ? 'ONGOING' : undefined,
      })
    ).items;
  } catch {
    return (
      <p className={styles.note} role="alert">
        {t('불러오지 못했습니다. 잠시 후 다시 시도해 주세요.')}
      </p>
    );
  }
  const featured = items.find((item) => item.id === featuredId) ?? items[0];
  if (!featured) {
    return <p className={styles.note}>{emptyText}</p>;
  }
  // 첫 묶음은 고른 사진, 다음부터는 나머지를 순서대로 큰 사진 1 + 목록 3으로 나눈다.
  // 꽉 차지 않는 묶음은 빈칸이 생겨 첫 묶음이 아니면 뺀다.
  const ordered = [featured, ...items.filter((item) => item !== featured)];
  const pages = [];
  for (let i = 0; i < ordered.length; i += COUNT + 1) {
    const page = ordered.slice(i, i + COUNT + 1);
    if (i === 0 || page.length > COUNT) pages.push(page);
  }
  return (
    <BestCarousel>
      {pages.map(([first, ...rest]) => (
        <BestPanel key={first!.id} featured={first!} items={rest} />
      ))}
    </BestCarousel>
  );
}
