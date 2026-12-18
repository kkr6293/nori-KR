'use client';

import { useEffect, useRef, useState } from 'react';
import * as styles from './PeriodCalendar.css';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_COUNT = 18;

const pad = (n: number) => String(n).padStart(2, '0');
const iso = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;

// "2026-12-04" → "2026.12.04"
export function dotted(value: string) {
  return value.replaceAll('-', '.');
}

type Props = {
  from: string;
  to: string;
  onChange: (from: string, to: string) => void;
};

// 기간 선택 달력: 첫 번째로 누른 날이 시작일, 두 번째로 누른 날이 종료일이다.
// 종료일이 시작일보다 앞이면 새 시작일로 다시 잡고, 같은 날을 두 번 누르면 하루만 고른다.
export function PeriodCalendar({ from, to, onChange }: Props) {
  const scroller = useRef<HTMLDivElement>(null);
  const anchor = useRef<HTMLDivElement>(null);

  // 달력을 여는 순간의 날짜(렌더마다 바뀌지 않도록 한 번만 만든다)
  const [now] = useState(() => new Date());
  const first = from || iso(now.getFullYear(), now.getMonth(), now.getDate());
  const startYear = Math.min(now.getFullYear(), Number(first.slice(0, 4)));
  const startMonth =
    startYear === now.getFullYear()
      ? Math.min(now.getMonth(), Number(first.slice(5, 7)) - 1)
      : Number(first.slice(5, 7)) - 1;
  const todayIso = iso(now.getFullYear(), now.getMonth(), now.getDate());

  // 열 때 고른 시작일(없으면 이번 달)이 있는 달로 스크롤한다.
  useEffect(() => {
    if (scroller.current && anchor.current) {
      scroller.current.scrollTop = anchor.current.offsetTop - 8;
    }
  }, []);

  const pick = (day: string) => {
    if (!from || (from && to)) onChange(day, '');
    else if (day < from) onChange(day, '');
    else onChange(from, day);
  };

  const months = Array.from({ length: MONTH_COUNT }, (_, i) => {
    const index = startMonth + i;
    return { y: startYear + Math.floor(index / 12), m: index % 12 };
  });
  const anchorKey = first.slice(0, 7);

  return (
    <div className={styles.calendar}>
      <div className={styles.weekdays} aria-hidden>
        {WEEKDAYS.map((w, i) => (
          <span
            key={w}
            className={i === 0 ? styles.sun : i === 6 ? styles.sat : undefined}
          >
            {w}
          </span>
        ))}
      </div>

      <div className={styles.scroller} ref={scroller}>
        {months.map(({ y, m }) => {
          const lead = new Date(Date.UTC(y, m, 1)).getUTCDay();
          const days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
          const key = `${y}-${pad(m + 1)}`;
          return (
            <div
              key={key}
              ref={key === anchorKey ? anchor : undefined}
              className={styles.month}
            >
              <h3 className={styles.monthTitle}>
                {MONTHS[m]} {y}
              </h3>
              <div className={styles.grid}>
                {Array.from({ length: lead }, (_, i) => (
                  <span key={`b${i}`} />
                ))}
                {Array.from({ length: days }, (_, i) => {
                  const day = iso(y, m, i + 1);
                  const dow = (lead + i) % 7;
                  const isStart = day === from;
                  const isEnd = day === to;
                  const range = from && to && from !== to;
                  const inside = Boolean(range && day > from && day < to);
                  const cell = [
                    styles.cell,
                    inside && styles.cellInside,
                    range && isStart && styles.cellStart,
                    range && isEnd && styles.cellEnd,
                  ]
                    .filter(Boolean)
                    .join(' ');
                  const selected = isStart || isEnd;
                  const tone =
                    dow === 0 ? styles.daySun : dow === 6 ? styles.daySat : '';
                  return (
                    <div key={day} className={cell}>
                      <button
                        type="button"
                        className={`${styles.day} ${selected ? styles.daySelected : tone} ${day === todayIso && !selected ? styles.dayToday : ''}`}
                        aria-pressed={selected}
                        aria-label={`${MONTHS[m]} ${i + 1}, ${y}`}
                        onClick={() => pick(day)}
                      >
                        {i + 1}
                        {isStart && (
                          <span className={styles.tag}>
                            {range || !to ? 'Start' : ''}
                          </span>
                        )}
                        {isEnd && range && (
                          <span className={styles.tag}>End</span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
