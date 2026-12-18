'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import * as styles from './MobileFilters.css';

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
  status: 'Status',
  region: 'Region',
  period: 'Period',
};

// 모바일 필터: 목록 위에 둥근 칩을 가로로 늘어놓고, 누르면 아래에서 선택창이 올라온다.
// 선택창에서 고른 뒤 "Apply"를 누르면 주소(?status=&region=&from=&to=)로 이동한다.
export function MobileFilters(props: Props) {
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
    router.push(qs ? `${props.basePath}?${qs}` : props.basePath);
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

  return (
    <>
      <div className={styles.bar}>
        {chips.map(({ kind, active }) => (
          <button
            key={kind}
            type="button"
            className={`${styles.chip} ${active ? styles.chipActive : ''}`}
            onClick={() => openSheet(kind)}
          >
            {TITLES[kind]}
            {active > 0 && ` (${active})`}
            <span className={styles.chevron} aria-hidden />
          </button>
        ))}
      </div>

      {open && (
        <>
          <div className={styles.overlay} onClick={close} aria-hidden />
          <dialog
            open
            className={styles.sheet}
            aria-label={`Filter by ${TITLES[open]}`}
          >
            <div className={styles.sheetHead}>
              <h2 className={styles.sheetTitle}>Filter by {TITLES[open]}</h2>
              <button
                type="button"
                className={styles.close}
                onClick={close}
                aria-label="Close"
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
              <div className={styles.dates}>
                <label className={styles.dateField}>
                  From
                  <input
                    type="date"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    className={styles.dateInput}
                  />
                </label>
                <label className={styles.dateField}>
                  To
                  <input
                    type="date"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    className={styles.dateInput}
                  />
                </label>
              </div>
            )}

            <button
              type="button"
              className={styles.apply}
              disabled={!changed}
              onClick={apply}
            >
              Apply
            </button>
          </dialog>
        </>
      )}
    </>
  );
}
