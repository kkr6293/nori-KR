'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ResetIcon } from '@/components/icons';
import { useT } from '@/lib/i18n/client';
import * as styles from './MobileFilters.css';
import { dotted, PeriodCalendar } from './PeriodCalendar';
import { kstToday, quickPeriods } from './quick-periods';

type Option = { value: string; label: string; count?: number };
type Kind = 'status' | 'region' | 'period';

type Props = {
  basePath: string;
  q: string;
  // 현재 선택값. status는 ''(기본 "Current & upcoming")일 수 있다.
  status: string;
  regions: string[];
  from: string;
  to: string;
  // 행사만 상태·기간 칩이 있다.
  statusOptions: Option[] | null;
  regionOptions: Option[];
  showPeriod: boolean;
};

const TITLES: Record<Kind, string> = {
  status: '상태',
  region: '지역',
  period: '기간',
};

// 기간 선택창 위의 빠른 기간 칩. 누르면 달력에 그 기간이 선택된다.
function QuickChips({
  from,
  to,
  onPick,
}: {
  from: string;
  to: string;
  onPick: (from: string, to: string) => void;
}) {
  const t = useT();
  const [today] = useState(() => kstToday());
  return (
    <div className={styles.quickRow}>
      {quickPeriods(today).map((p) => {
        const active = from === p.from && to === p.to;
        return (
          <button
            key={p.key}
            type="button"
            className={`${styles.quickChip} ${active ? styles.quickChipActive : ''}`}
            aria-pressed={active}
            onClick={() => onPick(p.from, p.to)}
          >
            {t(p.label)}
          </button>
        );
      })}
    </div>
  );
}

// 모바일 필터: 목록 위에 둥근 칩을 가로로 늘어놓고, 누르면 아래에서 선택창이 올라온다.
// 선택창에서 고른 뒤 "Apply"를 누르면 주소(?status=&region=&from=&to=)로 이동한다.
export function MobileFilters(props: Props) {
  const t = useT();
  const router = useRouter();
  const [open, setOpen] = useState<Kind | null>(null);
  const [status, setStatus] = useState(props.status);
  const [regions, setRegions] = useState(props.regions);
  const [from, setFrom] = useState(props.from);
  const [to, setTo] = useState(props.to);

  const close = () => setOpen(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const openSheet = (kind: Kind) => {
    // 열 때마다 현재 적용된 값에서 시작한다.
    setStatus(props.status);
    setRegions(props.regions);
    setFrom(props.from);
    setTo(props.to);
    setOpen(kind);
  };

  const changed =
    open === 'status'
      ? status !== props.status
      : open === 'region'
        ? regions.join(',') !== props.regions.join(',')
        : from !== props.from || to !== props.to;

  const apply = () => {
    const params = new URLSearchParams();
    if (props.q) params.set('q', props.q);
    if (status) params.set('status', status);
    for (const r of regions) params.append('region', r);
    if (from) params.set('from', from);
    if (to) params.set('to', to);
    const qs = params.toString();
    close();
    // 필터를 바꿔도 보고 있던 스크롤 위치를 유지한다.
    router.push(qs ? `${props.basePath}?${qs}` : props.basePath, {
      scroll: false,
    });
  };

  const toggleRegion = (value: string) =>
    setRegions((cur) =>
      cur.includes(value) ? cur.filter((r) => r !== value) : [...cur, value],
    );

  const chips: { kind: Kind; active: number }[] = [];
  if (props.statusOptions) {
    chips.push({ kind: 'status', active: props.status ? 1 : 0 });
  }
  chips.push({ kind: 'region', active: props.regions.length });
  if (props.showPeriod) {
    chips.push({ kind: 'period', active: props.from || props.to ? 1 : 0 });
  }

  // 초기화할 조건이 하나라도 있는지(검색어, 상태, 지역, 기간)
  const hasActiveFilters = Boolean(
    props.q ||
    props.status ||
    props.regions.length > 0 ||
    props.from ||
    props.to,
  );

  return (
    <>
      <div className={styles.barRow}>
        <div className={styles.bar}>
          {chips.map(({ kind, active }) => (
            <button
              key={kind}
              type="button"
              className={`${styles.chip} ${active ? styles.chipActive : ''}`}
              onClick={() => openSheet(kind)}
            >
              {t(TITLES[kind])}
              {active > 0 && ` (${active})`}
              <span className={styles.chevron} aria-hidden />
            </button>
          ))}
        </div>
        {/* 검색어·상태·지역·기간을 모두 비운 처음 목록으로 돌아간다. */}
        <Link
          href={props.basePath}
          scroll={false}
          className={styles.reset}
          aria-label={t('필터 초기화')}
          aria-disabled={!hasActiveFilters}
          tabIndex={hasActiveFilters ? undefined : -1}
        >
          <ResetIcon />
        </Link>
      </div>

      {open && (
        <>
          <div className={styles.overlay} onClick={close} aria-hidden />
          <dialog
            open
            className={`${styles.sheet} ${open === 'period' ? styles.sheetTall : ''}`}
            aria-label={t(`${TITLES[open]} 선택`)}
          >
            <div className={styles.sheetHead}>
              <h2 className={styles.sheetTitle}>
                {open === 'period' ? t('날짜 선택') : t(`${TITLES[open]} 선택`)}
              </h2>
              <button
                type="button"
                className={styles.close}
                onClick={close}
                aria-label={t('닫기')}
              >
                ×
              </button>
            </div>

            {open === 'status' && (
              <div className={styles.options}>
                {props.statusOptions?.map((o) => (
                  <label key={o.label} className={styles.option}>
                    <input
                      type="radio"
                      name="m-status"
                      className={styles.box}
                      checked={status === o.value}
                      onChange={() => setStatus(o.value)}
                    />
                    {o.label}
                  </label>
                ))}
              </div>
            )}

            {open === 'region' && (
              <div className={styles.options}>
                {props.regionOptions.map((o) => (
                  <label key={o.value} className={styles.option}>
                    <input
                      type="checkbox"
                      className={styles.box}
                      checked={regions.includes(o.value)}
                      onChange={() => toggleRegion(o.value)}
                    />
                    {o.label}
                    <span className={styles.count}>
                      {(o.count ?? 0).toLocaleString('en-US')}
                    </span>
                  </label>
                ))}
              </div>
            )}

            {open === 'period' && (
              <>
                <p className={styles.range}>
                  {from
                    ? `${dotted(from)} ~ ${to ? dotted(to) : t('종료일 선택')}`
                    : t('시작일과 종료일을 선택하세요')}
                </p>
                <QuickChips
                  from={from}
                  to={to}
                  onPick={(start, end) => {
                    setFrom(start);
                    setTo(end);
                  }}
                />
                <PeriodCalendar
                  from={from}
                  to={to}
                  onChange={(start, end) => {
                    setFrom(start);
                    setTo(end);
                  }}
                />
                <div className={styles.footer}>
                  <button
                    type="button"
                    className={styles.footerReset}
                    disabled={!from && !to}
                    onClick={() => {
                      setFrom('');
                      setTo('');
                    }}
                  >
                    <ResetIcon /> {t('초기화')}
                  </button>
                  <button
                    type="button"
                    className={styles.footerApply}
                    disabled={!changed}
                    onClick={apply}
                  >
                    {t('적용')}
                  </button>
                </div>
              </>
            )}

            {open !== 'period' && (
              <button
                type="button"
                className={styles.apply}
                disabled={!changed}
                onClick={apply}
              >
                {t('적용')}
              </button>
            )}
          </dialog>
        </>
      )}
    </>
  );
}
