'use client';

import { useState, useTransition } from 'react';
import type { ContentCardData } from '@/components/ContentRow';
import { ContentRow } from '@/components/ContentRow';
import { loadMoreContents } from './actions';
import * as styles from './ContentList.css';
import * as filterStyles from './FilterLayout.css';

type Props = {
  initialItems: ContentCardData[];
  initialHasMore: boolean;
  category: string;
  q?: string | undefined;
  status?: string | undefined;
  regions?: string[] | undefined;
  from?: string | undefined;
  to?: string | undefined;
};

// 첫 페이지는 서버에서 받아 오고, "더 보기"는 Server Action으로 이어서 받는다.
// 검색어·필터가 바뀌면 부모가 key를 바꿔서 이 컴포넌트가 새로 시작한다.
export function ContentList({
  initialItems,
  initialHasMore,
  category,
  q,
  status,
  regions,
  from,
  to,
}: Props) {
  const [items, setItems] = useState(initialItems);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();

  if (items.length === 0) {
    return <p className={styles.empty}>No results found.</p>;
  }

  const loadMore = () => {
    setFailed(false);
    startTransition(async () => {
      try {
        const page = await loadMoreContents({
          category,
          q,
          status,
          regions,
          from,
          to,
          offset: items.length,
        });
        setItems((prev) => [...prev, ...page.items]);
        setHasMore(page.hasMore);
      } catch {
        setFailed(true);
      }
    });
  };

  return (
    <>
      <ul className={styles.rows}>
        {items.map((item) => (
          <li key={item.id}>
            <ContentRow item={item} />
          </li>
        ))}
      </ul>
      {(hasMore || failed) && (
        <div className={styles.footer}>
          {failed && (
            <p className={styles.error} role="alert">
              Could not load more. Please try again.
            </p>
          )}
          <button
            type="button"
            className={styles.button}
            onClick={loadMore}
            disabled={pending}
          >
            {pending ? 'Loading…' : 'Show more'}
            <span className={filterStyles.moreArrow} aria-hidden />
          </button>
        </div>
      )}
    </>
  );
}
