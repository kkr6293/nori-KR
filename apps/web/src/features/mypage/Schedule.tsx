'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { ContentCardData } from '@/components/ContentCard';
import { useFavorites } from '@/features/contents/favorites';
import type { Lang } from '@/lib/i18n/core';
import {
  formatDateRange,
  formatMonth,
  pickText,
} from '@/features/contents/format';
import { kstToday } from '@/features/contents/quick-periods';
import { useT } from '@/lib/i18n/client';
import { fetchSavedContents } from './actions';
import {
  monthWeeks,
  shiftMonth,
  weekBars,
  type CalendarEvent,
} from './calendar';
import * as page from './MyPage.css';
import * as styles from './Schedule.css';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

function toEvents(items: ContentCardData[], lang: Lang): CalendarEvent[] {
  return items.flatMap((i) =>
    i.category === 'EVENT' && i.startDate
      ? [
          {
            id: i.id,
            title: pickText(i.titleEn ?? null, i.titleKo, lang) ?? '',
            start: i.startDate,
            end: i.endDate ?? i.startDate,
          },
        ]
      : [],
  );
}

// 마이페이지 "내 일정": 하트를 누른 축제의 기간을 달력에 막대로 보여 준다.
// 저장 정보가 브라우저에 있어 클라이언트에서 그린다.
export function Schedule() {
  const t = useT();
  const ids = useFavorites();
  const [events, setEvents] = useState<CalendarEvent[] | null>(null);
  const [failed, setFailed] = useState(false);
  const today = kstToday();
  const [month, setMonth] = useState(() => today.slice(0, 7));

  useEffect(() => {
    let cancelled = false;
    fetchSavedContents(ids)
      .then((items) => {
        if (cancelled) return;
        setEvents(toEvents(items, t.lang));
        setFailed(false);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [ids, t.lang]);

  const [year, monthNumber] = month.split('-').map(Number) as [number, number];
  const inMonth = (events ?? [])
    .filter((e) => e.start.slice(0, 7) <= month && e.end.slice(0, 7) >= month)
    .sort((a, b) => a.start.localeCompare(b.start));

  return (
    <section className={page.card} aria-labelledby="schedule-title">
      <h2 id="schedule-title" className={page.cardTitle}>
        {t('내 일정')}
      </h2>

      <div className={styles.nav}>
        <button
          type="button"
          className={styles.navButton}
          onClick={() => setMonth(shiftMonth(month, -1))}
          aria-label={t('이전 달')}
        >
          ‹
        </button>
        <p className={styles.monthTitle} aria-live="polite">
          {formatMonth(year, monthNumber, t.lang)}
        </p>
        <button
          type="button"
          className={styles.navButton}
          onClick={() => setMonth(shiftMonth(month, 1))}
          aria-label={t('다음 달')}
        >
          ›
        </button>
        <button
          type="button"
          className={styles.todayButton}
          onClick={() => setMonth(today.slice(0, 7))}
        >
          {t('오늘')}
        </button>
      </div>

      <div className={styles.weekdays} aria-hidden>
        {WEEKDAYS.map((w) => (
          <span key={w}>{t(w)}</span>
        ))}
      </div>

      <div className={styles.calendar}>
        {monthWeeks(month).map((week) => (
          <div key={week[0]} className={styles.week}>
            <div className={styles.days}>
              {week.map((day) => (
                <span
                  key={day}
                  className={`${styles.day} ${day.startsWith(month) ? '' : styles.outside}`}
                >
                  <span className={day === today ? styles.today : undefined}>
                    {Number(day.slice(8))}
                  </span>
                </span>
              ))}
            </div>
            <div className={styles.bars}>
              {weekBars(week, events ?? []).map((bar) => (
                <Link
                  key={bar.id}
                  href={`/events/${bar.id}`}
                  title={bar.title}
                  className={[
                    styles.bar,
                    bar.continuesBefore && styles.openStart,
                    bar.continuesAfter && styles.openEnd,
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={{
                    gridColumn: `${bar.column} / span ${bar.span}`,
                    gridRow: bar.lane + 1,
                  }}
                >
                  {bar.title}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      {failed ? (
        <p className={page.empty} role="alert">
          {t('일정을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.')}
        </p>
      ) : events === null ? (
        <p className={page.empty}>{t('불러오는 중…')}</p>
      ) : events.length === 0 ? (
        <>
          <p className={page.empty}>
            {t('축제 상세에서 하트를 누르면 일정이 여기에 표시됩니다.')}
          </p>
          <div className={page.cardFoot}>
            <Link href="/events" className={page.outlineButton}>
              {t('축제 보기')}
            </Link>
          </div>
        </>
      ) : inMonth.length === 0 ? (
        <p className={page.empty}>
          {t('이 달에는 저장한 축제 일정이 없습니다.')}
        </p>
      ) : (
        <ul className={styles.list}>
          {inMonth.map((e) => (
            <li key={e.id}>
              <Link href={`/events/${e.id}`} className={styles.listRow}>
                <span className={styles.listTitle}>{e.title}</span>
                <span className={styles.listDate}>
                  {formatDateRange(e.start, e.end)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
