// UI는 영어가 기본이다. 영문 데이터가 없으면 국문으로 대체한다.
export const pickText = (en: string | null, ko: string | null) =>
  en?.trim() || ko?.trim() || null;

const formatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

const shortFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

// 'YYYY-MM-DD' 달력 날짜를 시간대 영향 없이 표시한다.
const formatDay = (day: string) =>
  formatter.format(new Date(`${day}T00:00:00Z`));

export function formatDateRange(
  start: string | null,
  end: string | null,
): string | null {
  if (!start) return null;
  if (!end || end === start) return formatDay(start);
  // 같은 해이면 시작일의 연도는 생략한다. (Dec 9 – Dec 24, 2026)
  const startText =
    start.slice(0, 4) === end.slice(0, 4)
      ? shortFormatter.format(new Date(`${start}T00:00:00Z`))
      : formatDay(start);
  return `${startText} – ${formatDay(end)}`;
}

// 카드용 짧은 날짜: 연도 두 자리를 포함해 "26.03.31", 기간이면 "26.03.31 – 26.04.05".
export function formatDateRangeShort(
  start: string | null,
  end: string | null,
): string | null {
  if (!start) return null;
  const md = (day: string) =>
    `${day.slice(2, 4)}.${day.slice(5, 7)}.${day.slice(8, 10)}`;
  if (!end || end === start) return md(start);
  return `${md(start)} – ${md(end)}`;
}

export const STATUS_LABEL = {
  UPCOMING: 'Upcoming',
  ONGOING: 'Ongoing',
  ENDED: 'Ended',
} as const;
