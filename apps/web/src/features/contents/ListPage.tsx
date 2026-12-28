import { CATEGORY_NOUN } from '@/lib/content-path';
import Link from 'next/link';
import { Suspense } from 'react';
import type { ContentCategory, EventStatus } from '@/gql/graphql';
import { ResetIcon, SearchIcon } from '@/components/icons';
import { getT } from '@/lib/i18n/server';
import { fetchContents, fetchRegionCounts } from './api';
import { ListHero } from './ListHero';
import { ContentList } from './ContentList';
import { MobileFilters } from './MobileFilters';
import { ExpandableOptions } from './ExpandableOptions';
import { FilterLayout } from './FilterLayout';
import * as filterStyles from './FilterLayout.css';
import { REGION_OPTIONS } from './format';
import { kstToday, quickPeriods } from './quick-periods';
import * as styles from './ListPage.css';

export type SearchParams = Promise<
  Record<string, string | string[] | undefined>
>;

const STATUS_FILTERS: { value: EventStatus | undefined; label: string }[] = [
  { value: undefined, label: '진행 중·예정' },
  { value: 'ONGOING', label: '진행 중' },
  { value: 'UPCOMING', label: '예정' },
  { value: 'ENDED', label: '종료' },
];

const first = (v: string | string[] | undefined) =>
  Array.isArray(v) ? v[0] : v;

const toStatus = (v: string | undefined): EventStatus | undefined =>
  STATUS_FILTERS.find((f) => f.value === v)?.value;

type Filters = {
  q: string | undefined;
  status: EventStatus | undefined;
  // 짧은 지역 이름(주소 표기)
  regions: string[];
  from: string | undefined;
  to: string | undefined;
};

// 지역은 처음에 8개만 보여 주고 나머지는 "Show more"로 펼친다.
const REGION_VISIBLE = 8;

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const toDate = (v: string | undefined) =>
  v && DATE_RE.test(v) ? v : undefined;

function hrefWith(basePath: string, f: Filters) {
  const params = new URLSearchParams();
  if (f.q) params.set('q', f.q);
  if (f.status) params.set('status', f.status);
  for (const r of f.regions) params.append('region', r);
  if (f.from) params.set('from', f.from);
  if (f.to) params.set('to', f.to);
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

type Props = {
  category: ContentCategory;
  basePath: string;
  eyebrow: string;
  heading: [string, string];
  description: string;
  searchParams: SearchParams;
};

// searchParams는 요청 시점에만 알 수 있으므로 Suspense 안쪽에서 읽는다.
export function ListPage(props: Props) {
  return (
    <main className={styles.page}>
      <ListHero
        eyebrow={props.eyebrow}
        heading={props.heading}
        description={props.description}
      />
      <Suspense fallback={<ListSkeleton />}>
        <ListContent {...props} />
      </Suspense>
    </main>
  );
}

async function ListContent({ category, basePath, searchParams }: Props) {
  const t = await getT();
  const raw = await searchParams;
  const isEvent = category === 'EVENT';
  const filters: Filters = {
    q: first(raw.q)?.trim().slice(0, 100) || undefined,
    status: isEvent ? toStatus(first(raw.status)) : undefined,
    regions: REGION_OPTIONS.filter((r) =>
      [raw.region ?? []].flat().includes(r.key),
    ).map((r) => r.key),
    from: isEvent ? toDate(first(raw.from)) : undefined,
    to: isEvent ? toDate(first(raw.to)) : undefined,
  };
  const { q, status, regions, from, to } = filters;
  // 초기화할 조건이 하나라도 있는지(검색어, 상태, 지역, 기간)
  const hasActiveFilters = Boolean(
    q || status || regions.length > 0 || from || to,
  );
  const regionKos = REGION_OPTIONS.filter((r) => regions.includes(r.key)).map(
    (r) => r.ko,
  );

  // 조회에 실패하면 예외를 그대로 던져 오류 화면(app/error.tsx, 다시 시도 버튼)이 뜨게 한다.
  const [page, regionCounts] = await Promise.all([
    fetchContents({ category, q, status, regions: regionKos, from, to }),
    fetchRegionCounts({ category, q, status, from, to }),
  ]);

  // 지역은 여러 개를 고를 수 있어 누르면 켜고 끈다.
  const toggleRegion = (key: string) =>
    regions.includes(key)
      ? regions.filter((r) => r !== key)
      : [...regions, key];

  const regionItems = REGION_OPTIONS.map((r) => (
    <li key={r.key}>
      <Link
        scroll={false}
        href={hrefWith(basePath, { ...filters, regions: toggleRegion(r.key) })}
        className={filterStyles.option}
        aria-current={regions.includes(r.key)}
      >
        {t(r.label)}{' '}
        <span className={filterStyles.optionCount}>
          {(regionCounts.get(r.ko) ?? 0).toLocaleString('en-US')}
        </span>
      </Link>
    </li>
  ));

  const summaryText = q
    ? t('“{q}” 결과 {n}건', { q, n: page.totalCount })
    : t('결과 {n}건', { n: page.totalCount });

  return (
    <>
      <FilterLayout
        summary={summaryText}
        search={
          // 일반 GET 폼이라 주소(?q=)로 이동한다. 다른 필터는 그대로 유지한다.
          <search className={filterStyles.searchWrap}>
            <form
              id="search"
              action={basePath}
              method="get"
              className={filterStyles.searchForm}
            >
              {status && <input type="hidden" name="status" value={status} />}
              {regions.map((r) => (
                <input key={r} type="hidden" name="region" value={r} />
              ))}
              {from && <input type="hidden" name="from" value={from} />}
              {to && <input type="hidden" name="to" value={to} />}
              <input
                type="search"
                name="q"
                defaultValue={q}
                maxLength={100}
                placeholder={t(`${CATEGORY_NOUN[category]} 검색`)}
                aria-label={t('검색')}
                className={filterStyles.searchInput}
              />
              <button
                type="submit"
                className={filterStyles.searchButton}
                aria-label={t('검색')}
              >
                <SearchIcon />
              </button>
            </form>
          </search>
        }
        mobileFilters={
          <MobileFilters
            basePath={basePath}
            q={q ?? ''}
            status={status ?? ''}
            regions={regions}
            from={from ?? ''}
            to={to ?? ''}
            statusOptions={
              isEvent
                ? STATUS_FILTERS.map((f) => ({
                    value: f.value ?? '',
                    label: t(f.label),
                  }))
                : null
            }
            regionOptions={REGION_OPTIONS.map((r) => ({
              value: r.key,
              label: t(r.label),
              count: regionCounts.get(r.ko) ?? 0,
            }))}
            showPeriod={isEvent}
          />
        }
        filters={
          <>
            <div className={filterStyles.panelHead}>
              {/* PC에서는 결과 수가 초기화 버튼과 같은 줄(필터 바로 위)에 놓인다. */}
              <p className={filterStyles.panelSummary}>{summaryText}</p>
              {/* 검색어·상태·지역·기간을 모두 비운 처음 목록으로 돌아간다. */}
              <Link
                scroll={false}
                href={basePath}
                className={filterStyles.resetButton}
                aria-label={t('필터 초기화')}
                title={t('필터 초기화')}
                aria-disabled={!hasActiveFilters}
                tabIndex={hasActiveFilters ? undefined : -1}
              >
                <ResetIcon />
              </Link>
            </div>
            {isEvent && (
              // 제목을 누르면 접고 펼 수 있다. 상태는 가장 자주 쓰므로 처음부터 펼쳐 둔다.
              <details className={filterStyles.section} open>
                <summary className={filterStyles.sectionTitle}>
                  {t('상태')}
                </summary>
                <ul className={filterStyles.options}>
                  {STATUS_FILTERS.map((f) => (
                    <li key={f.label}>
                      <Link
                        scroll={false}
                        href={hrefWith(basePath, {
                          ...filters,
                          status: f.value,
                        })}
                        className={filterStyles.option}
                        aria-current={f.value === status}
                      >
                        {t(f.label)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            )}
            <details className={filterStyles.section} open>
              <summary className={filterStyles.sectionTitle}>
                {t('지역')}
              </summary>
              <ExpandableOptions
                visible={regionItems.slice(0, REGION_VISIBLE)}
                hidden={regionItems.slice(REGION_VISIBLE)}
                hasSelectedHidden={REGION_OPTIONS.slice(REGION_VISIBLE).some(
                  (r) => regions.includes(r.key),
                )}
              />
            </details>
            {isEvent && (
              <details
                className={filterStyles.section}
                open={from !== undefined || to !== undefined}
              >
                <summary className={filterStyles.sectionTitle}>
                  {t('기간')}
                </summary>
                {/* 빠른 기간: 누르면 그 기간으로 바로 이동한다(다른 조건은 유지). */}
                <div className={filterStyles.quickRow}>
                  {quickPeriods(kstToday()).map((p) => {
                    const active = from === p.from && to === p.to;
                    return (
                      <Link
                        scroll={false}
                        key={p.key}
                        href={hrefWith(basePath, {
                          ...filters,
                          from: p.from,
                          to: p.to,
                        })}
                        className={`${filterStyles.quickChip} ${active ? filterStyles.quickChipActive : ''}`}
                        aria-current={active ? 'true' : undefined}
                      >
                        {t(p.label)}
                      </Link>
                    );
                  })}
                </div>
                {/* 기간과 하루라도 겹치는 행사를 보여 준다. 주소로 이동하는 일반 폼이다. */}
                <form
                  action={basePath}
                  method="get"
                  className={filterStyles.dateForm}
                >
                  {q && <input type="hidden" name="q" value={q} />}
                  {status && (
                    <input type="hidden" name="status" value={status} />
                  )}
                  {regions.map((r) => (
                    <input key={r} type="hidden" name="region" value={r} />
                  ))}
                  <label className={filterStyles.dateField}>
                    {t('시작#from')}
                    <input
                      type="date"
                      name="from"
                      defaultValue={from}
                      className={filterStyles.dateInput}
                    />
                  </label>
                  <label className={filterStyles.dateField}>
                    {t('종료#to')}
                    <input
                      type="date"
                      name="to"
                      defaultValue={to}
                      className={filterStyles.dateInput}
                    />
                  </label>
                  <div className={filterStyles.dateActions}>
                    <button type="submit" className={filterStyles.applyButton}>
                      {t('적용')}
                    </button>
                    {(from || to) && (
                      <Link
                        scroll={false}
                        href={hrefWith(basePath, {
                          ...filters,
                          from: undefined,
                          to: undefined,
                        })}
                        className={filterStyles.clearLink}
                      >
                        {t('지우기')}
                      </Link>
                    )}
                  </div>
                </form>
              </details>
            )}
          </>
        }
      >
        <ContentList
          key={`${q ?? ''}|${status ?? ''}|${regions.join(',')}|${from ?? ''}|${to ?? ''}`}
          initialItems={page.items}
          initialHasMore={page.hasMore}
          category={category}
          q={q}
          status={status}
          regions={regionKos}
          from={from}
          to={to}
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
