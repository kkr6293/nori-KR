import type { Lang } from '@/lib/i18n/core';

// 콘텐츠 데이터는 고른 화면 언어의 값을 쓰고, 없으면 다른 언어로 대체한다.
export const pickText = (en: string | null, ko: string | null, lang: Lang) =>
  (lang === 'en' ? en?.trim() || ko?.trim() : ko?.trim() || en?.trim()) || null;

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

// 한국어 화면의 짧은 지역명. REGION_SHORT의 영문 값은 영어 화면과 주소의 ?region= 에 쓴다.
const REGION_LABEL: Record<string, string> = {
  서울특별시: '서울',
  부산광역시: '부산',
  대구광역시: '대구',
  인천광역시: '인천',
  광주광역시: '광주',
  대전광역시: '대전',
  울산광역시: '울산',
  세종특별자치시: '세종',
  경기도: '경기',
  강원특별자치도: '강원',
  충청북도: '충북',
  충청남도: '충남',
  전북특별자치도: '전북',
  전라남도: '전남',
  전남광주통합특별시: '전남광주',
  경상북도: '경북',
  경상남도: '경남',
  경남: '경남',
  제주특별자치도: '제주',
};

// 필터에 보여 줄 시·도 목록(짧은 이름, 국문 이름). API에는 국문 이름을 보낸다.
export const REGION_OPTIONS: { key: string; ko: string; label: string }[] = [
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
].map(([ko]) => ({
  key: REGION_SHORT[ko!]!,
  ko: ko!,
  label: REGION_LABEL[ko!]!,
}));

export const pickRegionShort = (
  en: string | null,
  ko: string | null,
  lang: Lang,
) =>
  (ko && (lang === 'en' ? REGION_SHORT : REGION_LABEL)[ko.trim()]) ||
  pickText(en, ko, lang);

const MONTHS_EN = [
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

// 달력 제목·날짜 이름. month는 1~12. "2026년 12월 5일" / "December 5, 2026"
export function formatMonth(
  year: number,
  month: number,
  lang: Lang,
  day?: number,
): string {
  if (lang === 'en') {
    return `${MONTHS_EN[month - 1]} ${day ? `${day}, ` : ''}${year}`;
  }
  return `${year}년 ${month}월${day ? ` ${day}일` : ''}`;
}

// 상세용 날짜: 연도 네 자리를 점으로 나눠 "2026.10.10", 기간이면 "2026.10.10 ~ 2026.11.11".
// 'YYYY-MM-DD' 달력 날짜를 그대로 바꾸므로 시간대 영향이 없다.
const dotted = (day: string) => day.replaceAll('-', '.');

export function formatDateRange(
  start: string | null,
  end: string | null,
): string | null {
  if (!start) return null;
  if (!end || end === start) return dotted(start);
  return `${dotted(start)} ~ ${dotted(end)}`;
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
  UPCOMING: '예정',
  ONGOING: '진행 중',
  ENDED: '종료',
} as const;
