import type { ReactNode } from 'react';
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

// 왼쪽 필터 패널 + 오른쪽 목록. 위 줄에 결과 수(왼쪽)와 검색창(오른쪽)이 있다.
export function FilterLayout({
  filters,
  summary,
  search,
  mobileFilters,
  children,
}: Props) {
  const hasFilters = filters !== null;

  return (
    <>
      <div className={styles.toolbar}>
        <p className={styles.summary}>{summary}</p>
        {search}
      </div>

      <div className={hasFilters ? styles.withPanel : styles.noPanel}>
        {hasFilters && (
          <aside className={styles.panel} aria-label="Filters">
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
