'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ContentCard, type ContentCardData } from '@/components/ContentCard';
import { useFavorites } from '@/features/contents/favorites';
import { useT } from '@/lib/i18n/client';
import { fetchSavedContents } from './actions';
import * as styles from './MyPage.css';

// 맨 위의 활동 요약(숫자 4개)과 저장한 곳 목록. 저장 정보가 브라우저에 있어 클라이언트에서 그린다.
export function SavedSection({ commentCount }: { commentCount: number }) {
  const t = useT();
  const ids = useFavorites();
  const [items, setItems] = useState<ContentCardData[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchSavedContents(ids)
      .then((result) => {
        if (cancelled) return;
        setItems(result);
        setFailed(false);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [ids]);

  const count = (match: (item: ContentCardData) => boolean) =>
    items ? items.filter(match).length : '–';
  const stats = [
    { label: t('저장한 축제'), value: count((i) => i.category === 'EVENT') },
    { label: t('저장한 여행지'), value: count((i) => i.category === 'PLACE') },
    { label: t('저장한 맛집'), value: count((i) => i.category === 'FOOD') },
    { label: t('댓글'), value: commentCount },
  ];

  return (
    <>
      <section className={styles.card} aria-labelledby="activity">
        <h2 id="activity" className={styles.cardTitle}>
          {t('내 활동')}
        </h2>
        <dl className={styles.stats}>
          {stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <dt className={styles.statLabel}>{s.label}</dt>
              <dd className={styles.statValue}>{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="saved" className={styles.card} aria-labelledby="saved-title">
        <h2 id="saved-title" className={styles.cardTitle}>
          {t('저장한 곳')}
        </h2>
        {failed ? (
          <p className={styles.empty} role="alert">
            {t(
              '저장한 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.',
            )}
          </p>
        ) : items === null ? (
          <p className={styles.empty}>{t('불러오는 중…')}</p>
        ) : items.length === 0 ? (
          <>
            <p className={styles.empty}>
              {t('축제나 여행지의 하트를 누르면 이 브라우저에 저장됩니다.')}
            </p>
            <div className={styles.cardFoot}>
              <Link href="/events" className={styles.outlineButton}>
                {t('축제 보기')}
              </Link>
            </div>
          </>
        ) : (
          <ul className={styles.grid}>
            {items.map((item) => (
              <li key={item.id}>
                <ContentCard item={item} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
