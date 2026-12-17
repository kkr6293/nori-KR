import Link from 'next/link';
import { Suspense } from 'react';
import { ContentCard } from '@/components/ContentCard';
import { fetchContents } from '@/features/contents/api';
import * as styles from './BestFestivals.css';

const COUNT = 4;

// 메인 배너 아래 "베스트 축제" 섹션. 머리말은 왼쪽, 카드는 4개.
// 인기·조회 데이터가 아직 없어서 지금은 "진행 중" 행사의 앞쪽 4개(이미지 있는 것 우선 아님, 목록 정렬 그대로)를 보여 준다.
export function BestFestivals() {
  return (
    <section className={styles.section} aria-labelledby="best-festivals">
      <div className={styles.head}>
        <div>
          <p className={styles.eyebrow}>Best festivals</p>
          <h2 id="best-festivals" className={styles.title}>
            Festivals worth the trip
          </h2>
        </div>
        <Link href="/events" className={styles.viewAll}>
          View all
        </Link>
      </div>
      <Suspense fallback={<Skeleton />}>
        <BestList />
      </Suspense>
    </section>
  );
}

async function BestList() {
  let items;
  try {
    items = (await fetchContents({ category: 'EVENT', status: 'ONGOING' }))
      .items;
  } catch {
    return (
      <p className={styles.note} role="alert">
        Could not load festivals. Please try again in a moment.
      </p>
    );
  }
  const picked = items.slice(0, COUNT);
  if (picked.length === 0) {
    return <p className={styles.note}>No festivals right now.</p>;
  }
  return (
    <ul className={styles.grid}>
      {picked.map((item) => (
        <li key={item.id}>
          <ContentCard item={item} />
        </li>
      ))}
    </ul>
  );
}

function Skeleton() {
  return (
    <div className={styles.grid} aria-hidden>
      {Array.from({ length: COUNT }, (_, i) => (
        <div key={i} className={styles.skeletonCard} />
      ))}
    </div>
  );
}
