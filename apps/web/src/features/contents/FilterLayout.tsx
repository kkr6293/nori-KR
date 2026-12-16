'use client';

import { useState, type ReactNode } from 'react';
import * as styles from './FilterLayout.css';

type Props = {
  // 필터 패널 내용. 필터가 없는 목록(여행지)은 null이라 패널과 토글이 없다.
  filters: ReactNode | null;
  summary: string;
  children: ReactNode;
};

// 왼쪽 필터 패널 + 오른쪽 목록. 위 줄에 결과 수와 "Hide filters" 토글이 있다.
export function FilterLayout({ filters, summary, children }: Props) {
  const [hidden, setHidden] = useState(false);
  const hasFilters = filters !== null;

  return (
    <>
      <div className={styles.toolbar}>
        <p className={styles.summary}>{summary}</p>
        {hasFilters && (
          <button
            type="button"
            role="switch"
            aria-checked={hidden}
            className={styles.toggle}
            onClick={() => setHidden((h) => !h)}
          >
            <span className={styles.track} aria-hidden>
              <span className={styles.knob} />
            </span>
            Hide filters
          </button>
        )}
      </div>

      <div
        className={hasFilters && !hidden ? styles.withPanel : styles.noPanel}
      >
        {hasFilters && !hidden && (
          <aside className={styles.panel} aria-label="Filters">
            {filters}
          </aside>
        )}
        <div className={styles.results}>{children}</div>
      </div>
    </>
  );
}
