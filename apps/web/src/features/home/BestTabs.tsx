'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import type { ContentCategory } from '@/gql/graphql';
import { useT } from '@/lib/i18n/client';
import * as styles from './BestSection.css';

export type BestTab = {
  key: ContentCategory;
  label: string;
  title: string;
  // "전체보기"가 가는 목록 주소
  href: string;
  panel: ReactNode;
};

// 제목 아래의 축제·여행지·맛집 선택(알약 모양 버튼). 고른 분류에 맞춰 제목·"전체보기"·목록이 바뀐다.
export function BestTabs({ id, tabs }: { id: string; tabs: BestTab[] }) {
  const t = useT();
  const [selected, setSelected] = useState(tabs[0]?.key);
  const current = tabs.find((tab) => tab.key === selected);
  if (!current) return null;

  return (
    <>
      <h2 id={id} className={styles.bestTitle}>
        {current.title}
      </h2>
      <div className={styles.tabRow}>
        <div className={styles.tabs}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={styles.tab}
              aria-pressed={tab.key === current.key}
              onClick={() => setSelected(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <Link
          href={current.href}
          className={`${styles.viewAll} ${styles.tabViewAll}`}
        >
          {t('전체보기')}
        </Link>
      </div>
      {/* key: 분류를 바꾸면 사진과 목록을 새로 그린다. */}
      <div key={current.key}>{current.panel}</div>
    </>
  );
}
