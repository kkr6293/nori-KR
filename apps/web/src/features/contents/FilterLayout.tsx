import type { ReactNode } from 'react';
import { getT } from '@/lib/i18n/server';
import * as styles from './FilterLayout.css';

type Props = {
  // 필터 패널 내용. null이면 패널 없이 목록만 보인다.
  filters: ReactNode | null;
  summary: string;
  // 결과 수 줄의 오른쪽 끝에 놓는 검색창
  search?: ReactNode;
  // 모바일에서 목록 위에 놓는 가로 필터 칩
  mobileFilters?: ReactNode;
  children: ReactNode;
};

// 왼쪽 필터 패널 + 오른쪽 목록. 위 줄에 검색창(오른쪽)이 있고, 결과 수는 PC에서 필터 패널 맨 위
// (초기화 버튼과 같은 줄), 좁은 화면과 패널이 없을 때는 위 줄 왼쪽에 놓는다.
export async function FilterLayout({
  filters,
  summary,
  search,
  mobileFilters,
  children,
}: Props) {
  const t = await getT();
  const hasFilters = filters !== null;

  return (
    <>
      <div className={styles.toolbar}>
        <p className={hasFilters ? styles.summaryNarrow : styles.summary}>
          {summary}
        </p>
        {search}
      </div>

      <div className={hasFilters ? styles.withPanel : styles.noPanel}>
        {hasFilters && (
          <aside className={styles.panel} aria-label={t('필터')}>
            {filters}
          </aside>
        )}
        <div className={styles.results}>
          {mobileFilters}
          {children}
        </div>
      </div>
    </>
  );
}
