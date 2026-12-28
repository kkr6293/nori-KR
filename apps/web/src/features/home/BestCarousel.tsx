'use client';

import { Children, type ReactNode } from 'react';
import { useCarousel } from '@/components/CardCarousel';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons';
import { useT } from '@/lib/i18n/client';
import * as styles from './BestCarousel.css';

// 베스트 묶음(큰 사진 1 + 목록 3)을 한 장씩 보여 주고 양쪽 < > 버튼으로 넘긴다(손으로 밀어도 된다).
export function BestCarousel({ children }: { children: ReactNode }) {
  const t = useT();
  const { list, edge, move } = useCarousel();
  const scrollable = !(edge.start && edge.end);
  return (
    <div className={styles.carousel}>
      {scrollable && (
        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowPrev}`}
          onClick={() => move(-1)}
          disabled={edge.start}
          aria-label={t('이전 추천')}
        >
          <ChevronLeftIcon />
        </button>
      )}
      <ul className={styles.row} ref={list}>
        {Children.map(children, (child) => (
          <li className={styles.page}>{child}</li>
        ))}
      </ul>
      {scrollable && (
        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowNext}`}
          onClick={() => move(1)}
          disabled={edge.end}
          aria-label={t('다음 추천')}
        >
          <ChevronRightIcon />
        </button>
      )}
    </div>
  );
}
