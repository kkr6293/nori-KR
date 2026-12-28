import Link from 'next/link';
import type { ReactNode } from 'react';
import { GUIDE_TOPICS } from '@/features/guide/topics';
import { getT } from '@/lib/i18n/server';
import * as section from './BestSection.css';
import * as styles from './FirstTimeGuide.css';

// 항목별 한 줄 소개와 선 아이콘. 키는 GUIDE_TOPICS의 id와 같다.
const CARDS: Record<string, { hook: string; icon: ReactNode }> = {
  emergency: {
    hook: '경찰은 112, 구급차는 119. 통역이 필요하면 1330.',
    icon: (
      <path d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5L16 13l4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4Z" />
    ),
  },
  transport: {
    hook: '내릴 때도 카드를 찍어야 환승 할인을 받아요.',
    icon: (
      <>
        <rect x="5" y="4" width="14" height="13" rx="3" />
        <path d="M5 11h14M9 14h.01M15 14h.01M8 17l-1.5 3M16 17l1.5 3" />
      </>
    ),
  },
  food: {
    hook: '물과 반찬은 대부분 무료, 팁은 주지 않아도 돼요.',
    icon: (
      <path d="M4 11h16a8 8 0 0 1-5 7.4V20H9v-1.6A8 8 0 0 1 4 11ZM10 8l7-5M13 8l6-3.5" />
    ),
  },
  manners: {
    hook: '한옥이나 집에서는 신발을 벗고 들어가요.',
    icon: <path d="M3 11 12 4l9 7M6 9.5V20h12V9.5M10 20v-6h4v6" />,
  },
  shopping: {
    hook: '카드는 대부분 되지만 시장에서는 현금이 편해요.',
    icon: (
      <>
        <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
        <path d="M3 10h18M7 15h3" />
      </>
    ),
  },
};

// 메인의 "처음 한국에 왔다면" 섹션: 여행 가이드의 항목을 카드로 소개하고 그 위치로 연결한다.
export async function FirstTimeGuide() {
  const t = await getT();
  return (
    <section
      className={`${section.section} ${styles.last}`}
      aria-labelledby="first-time"
    >
      <div className={section.head}>
        <h2 id="first-time" className={section.title}>
          {t('처음 한국에 왔다면')}
        </h2>
        <Link href="/guide" className={section.viewAll}>
          {t('전체보기')}
        </Link>
      </div>
      <ul className={styles.grid}>
        {GUIDE_TOPICS.map((topic) => {
          const card = CARDS[topic.id];
          return (
            <li key={topic.id}>
              <Link href={`/guide#${topic.id}`} className={styles.card}>
                <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden>
                  {card?.icon}
                </svg>
                <strong className={styles.name}>{t(topic.title)}</strong>
                <span className={styles.hook}>{card && t(card.hook)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
