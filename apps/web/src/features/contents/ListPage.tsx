import Link from 'next/link';
import { Suspense } from 'react';
import type { ContentCategory, EventStatus } from '@/gql/graphql';
import { fetchContents } from './api';
import { ContentList } from './ContentList';
import { FilterLayout } from './FilterLayout';
import * as filterStyles from './FilterLayout.css';
import * as styles from './ListPage.css';

export type SearchParams = Promise<
  Record<string, string | string[] | undefined>
>;

const STATUS_FILTERS: { value: EventStatus | undefined; label: string }[] = [
  { value: undefined, label: 'Current & upcoming' },
  { value: 'ONGOING', label: 'Ongoing' },
  { value: 'UPCOMING', label: 'Upcoming' },
  { value: 'ENDED', label: 'Ended' },
];

const first = (v: string | string[] | undefined) =>
  Array.isArray(v) ? v[0] : v;

const toStatus = (v: string | undefined): EventStatus | undefined =>
  STATUS_FILTERS.find((f) => f.value === v)?.value;

function hrefWith(
  basePath: string,
  q: string | undefined,
  status: EventStatus | undefined,
) {
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (status) params.set('status', status);
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

type Props = {
  category: ContentCategory;
  basePath: string;
  title: string;
  description: string;
  searchParams: SearchParams;
};

// searchParams는 요청 시점에만 알 수 있으므로 Suspense 안쪽에서 읽는다.
export function ListPage(props: Props) {
  return (
    <main className={styles.page}>
      <h1 className={styles.heading}>{props.title}</h1>
      <p className={styles.sub}>{props.description}</p>
      <Suspense fallback={<ListSkeleton />}>
        <ListContent {...props} />
      </Suspense>
    </main>
  );
}

async function ListContent({ category, basePath, searchParams }: Props) {
  const raw = await searchParams;
  const q = first(raw.q)?.trim().slice(0, 100) || undefined;
  const status = category === 'EVENT' ? toStatus(first(raw.status)) : undefined;

  let page;
  try {
    page = await fetchContents({ category, q, status });
  } catch {
    return (
      <p className={styles.errorBox} role="alert">
        Could not load the list. Please try again in a moment.
      </p>
    );
  }

  return (
    <>
      <search id="search">
        <form action={basePath} className={styles.search}>
          <input
            type="search"
            name="q"
            defaultValue={q ?? ''}
            placeholder="Search by name or region"
            aria-label="Search"
            maxLength={100}
            className={styles.input}
          />
          {status && <input type="hidden" name="status" value={status} />}
          <button type="submit" className={styles.submit}>
            Search
          </button>
        </form>
      </search>

      <FilterLayout
        summary={`${page.totalCount} ${page.totalCount === 1 ? 'result' : 'results'}${q ? ` for “${q}”` : ''}`}
        filters={
          category === 'EVENT' ? (
            // 제목을 누르면 선택지가 펼쳐진다. 기본값이 아닌 상태를 고른 경우엔 펼쳐 둔다.
            <details
              className={filterStyles.section}
              open={status !== undefined}
            >
              <summary className={filterStyles.sectionTitle}>Status</summary>
              <ul className={filterStyles.options}>
                {STATUS_FILTERS.map((f) => (
                  <li key={f.label}>
                    <Link
                      href={hrefWith(basePath, q, f.value)}
                      className={filterStyles.option}
                      aria-current={f.value === status}
                    >
                      {f.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ) : null
        }
      >
        <ContentList
          key={`${q ?? ''}|${status ?? ''}`}
          initialItems={page.items}
          initialHasMore={page.hasMore}
          category={category}
          q={q}
          status={status}
        />
      </FilterLayout>
    </>
  );
}

function ListSkeleton() {
  return (
    <div className={styles.skeleton} aria-hidden>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className={styles.skeletonCard} />
      ))}
    </div>
  );
}
