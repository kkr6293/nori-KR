// UI는 영어가 기본이다. 영문 데이터가 없으면 국문으로 대체한다.
export const pickText = (en: string | null, ko: string | null) =>
  en?.trim() || ko?.trim() || null;

// 카드 배지용 짧은 지역명. 국문 시·도 이름을 기준으로 줄이고(영문 데이터가 어긋난 경우가 있다),
// 목록에 없는 값은 원래 이름을 그대로 쓴다.
const REGION_SHORT: Record<string, string> = {
  서울특별시: 'Seoul',
  부산광역시: 'Busan',
  대구광역시: 'Daegu',
  인천광역시: 'Incheon',
  광주광역시: 'Gwangju',
  대전광역시: 'Daejeon',
  울산광역시: 'Ulsan',
  세종특별자치시: 'Sejong',
  경기도: 'Gyeonggi',
  강원특별자치도: 'Gangwon',
  충청북도: 'Chungbuk',
  충청남도: 'Chungnam',
  전북특별자치도: 'Jeonbuk',
  전라남도: 'Jeonnam',
  전남광주통합특별시: 'Jeonnam-Gwangju',
  경상북도: 'Gyeongbuk',
  경상남도: 'Gyeongnam',
  경남: 'Gyeongnam',
  제주특별자치도: 'Jeju',
};

// 필터에 보여 줄 시·도 목록(짧은 이름, 국문 이름). API에는 국문 이름을 보낸다.
export const REGION_OPTIONS: { key: string; ko: string }[] = [
  ['서울특별시'],
  ['부산광역시'],
  ['대구광역시'],
  ['인천광역시'],
  ['대전광역시'],
  ['울산광역시'],
  ['세종특별자치시'],
  ['경기도'],
  ['강원특별자치도'],
  ['충청북도'],
  ['충청남도'],
  ['전북특별자치도'],
  ['전남광주통합특별시'],
  ['경상북도'],
  ['경상남도'],
  ['제주특별자치도'],
].map(([ko]) => ({ key: REGION_SHORT[ko!]!, ko: ko! }));

export const pickRegionShort = (en: string | null, ko: string | null) =>
  (ko && REGION_SHORT[ko.trim()]) || pickText(en, ko);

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
