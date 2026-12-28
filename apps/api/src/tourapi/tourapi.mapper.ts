// TourAPI 응답 항목을 DB에 저장할 형태로 바꾸는 순수 함수 모음.

export type TourItem = Record<string, string | undefined>;

export type ContentInput = {
  sourceId: string;
  sourceType: number;
  category: 'place' | 'event' | 'food';
  titleKo: string;
  addressKo: string | null;
  regionKo: string | null;
  imageUrl: string | null;
  latitude: number | null;
  longitude: number | null;
  startDate: string | null;
  endDate: string | null;
  sourceModifiedAt: Date | null;
};

export const EVENT_TYPE_ID = 15;
export const PLACE_TYPE_IDS = [12, 14] as const;
// 맛집(음식점)
export const FOOD_TYPE_ID = 39;

// '20261231' -> '2026-12-31'. 형식이 맞지 않으면 null.
export function toDay(value: string | undefined): string | null {
  const m = /^(\d{4})(\d{2})(\d{2})$/.exec(value ?? '');
  if (!m) return null;
  const [, y, mo, d] = m;
  const date = new Date(`${y}-${mo}-${d}T00:00:00Z`);
  // 2026-02-31 같은 존재하지 않는 날짜는 거른다.
  return date.toISOString().slice(0, 10) === `${y}-${mo}-${d}`
    ? `${y}-${mo}-${d}`
    : null;
}

// '20261119100716'(KST) -> Date
export function toModifiedAt(value: string | undefined): Date | null {
  const m = /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/.exec(value ?? '');
  if (!m) return null;
  const date = new Date(
    `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}+09:00`,
  );
  return Number.isNaN(date.getTime()) ? null : date;
}

// 좌표 문자열을 숫자로. 비어 있거나 0이면 위치 정보가 없는 것으로 본다.
export function toCoordinate(value: string | undefined): number | null {
  const n = Number(value);
  return value && Number.isFinite(n) && n !== 0 ? n : null;
}

const text = (value: string | undefined): string | null =>
  value?.trim() || null;

const ENTITIES: Record<string, string> = {
  '&nbsp;': ' ',
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
};

// 설명 본문의 HTML(<br> 등)을 일반 텍스트로 바꾼다.
export function cleanOverview(html: string | undefined): string | null {
  if (!html) return null;
  const cleaned = html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&(nbsp|amp|lt|gt|quot|#39);/g, (e) => ENTITIES[e] ?? e)
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return cleaned || null;
}

// 공공누리 유형: TourAPI의 'Type1'~'Type4'를 1~4로 바꾼다. 비었거나 모르는 값은 null.
export function parseKogl(value: string | undefined): number | null {
  const m = /^Type([1-4])$/i.exec(value?.trim() ?? '');
  return m ? Number(m[1]) : null;
}

const MAX_INTRO_LENGTH = 1000;

// 홈페이지 칸의 글(HTML 링크나 "공식 홈페이지 https://..." 같은 문장)에서 첫 http/https 주소만 뽑는다.
// 다른 스킴(javascript: 등)은 받지 않는다.
export function extractHomepage(raw: string | undefined): string | null {
  if (!raw) return null;
  const href = /href\s*=\s*["']([^"']+)["']/i.exec(raw)?.[1];
  const match = href ?? /(?:https?:\/\/|www\.)[^\s<>"']+/i.exec(raw)?.[0];
  if (!match) return null;
  const candidate = match
    .replace(/[)\].,;]+$/, '')
    .replace(/^(?=www\.)/i, 'https://');
  try {
    const url = new URL(candidate);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    if (url.href.length > 500) return null;
    return url.href;
  } catch {
    return null;
  }
}

export type IntroFields = {
  useTimeKo: string | null;
  useFeeKo: string | null;
  restDateKo: string | null;
};

function intro(value: string | undefined): string | null {
  const cleaned = cleanOverview(value);
  return cleaned ? cleaned.slice(0, MAX_INTRO_LENGTH) : null;
}

// 이용 정보(detailIntro2)는 유형마다 필드 이름이 달라서 한 모양으로 맞춘다.
// 관광지(12): 이용 시간·쉬는 날 / 문화시설(14): 이용 시간·요금·쉬는 날 / 행사(15): 공연 시간·요금(이용 요금 칸 이름이 usetimefestival이다).
export function toIntroFields(sourceType: number, item: TourItem): IntroFields {
  switch (sourceType) {
    case 12:
      return {
        useTimeKo: intro(item.usetime),
        useFeeKo: null,
        restDateKo: intro(item.restdate),
      };
    case 14:
      return {
        useTimeKo: intro(item.usetimeculture),
        useFeeKo: intro(item.usefee),
        restDateKo: intro(item.restdateculture),
      };
    case FOOD_TYPE_ID:
      return {
        useTimeKo: intro(item.opentimefood),
        useFeeKo: null,
        restDateKo: intro(item.restdatefood),
      };
    case EVENT_TYPE_ID:
      return {
        useTimeKo: intro(item.playtime),
        useFeeKo: intro(item.usetimefestival),
        restDateKo: null,
      };
    default:
      return { useTimeKo: null, useFeeKo: null, restDateKo: null };
  }
}

// 법정동 시·도 코드 -> 이름. 코드 표에 없으면 주소의 첫 단어를 쓴다.
export function resolveRegion(
  code: string | undefined,
  address: string | null,
  regions: ReadonlyMap<string, string>,
): string | null {
  return (code && regions.get(code)) || address?.split(/\s+/)[0] || null;
}

export function toContentInput(
  item: TourItem,
  regions: ReadonlyMap<string, string>,
): ContentInput | null {
  const sourceId = text(item.contentid);
  const titleKo = text(item.title);
  const sourceType = Number(item.contenttypeid);
  if (!sourceId || !titleKo || !Number.isInteger(sourceType)) return null;

  const isEvent = sourceType === EVENT_TYPE_ID;
  const address = [text(item.addr1), text(item.addr2)]
    .filter(Boolean)
    .join(' ');
  const startDate = isEvent ? toDay(item.eventstartdate) : null;
  // 행사인데 시작일을 알 수 없으면 상태 계산이 불가능하므로 건너뛴다.
  if (isEvent && !startDate) return null;

  return {
    sourceId,
    sourceType,
    category: isEvent
      ? 'event'
      : sourceType === FOOD_TYPE_ID
        ? 'food'
        : 'place',
    titleKo,
    addressKo: address || null,
    regionKo: resolveRegion(item.lDongRegnCd, address || null, regions),
    imageUrl: text(item.firstimage),
    latitude: toCoordinate(item.mapy),
    longitude: toCoordinate(item.mapx),
    startDate,
    endDate: isEvent ? toDay(item.eventenddate) : null,
    sourceModifiedAt: toModifiedAt(item.modifiedtime),
  };
}

// ---- 영문 서비스(EngService2) ----

// 영문 서비스의 유형 코드는 국문과 다르다. 76 관광지, 78 문화시설, 82 음식점, 85 행사.
export const ENG_PLACE_TYPE_IDS = [76, 78] as const;
export const ENG_EVENT_TYPE_ID = 85;
export const ENG_FOOD_TYPE_ID = 82;

const HANGUL = /[가-힣]/;

// 제목 끝의 괄호 묶음을 (괄호 안쪽 중첩까지 고려해) 분리한다.
function splitTrailingParen(
  title: string,
): { head: string; inner: string } | null {
  const t = title.trim();
  if (!t.endsWith(')')) return null;
  let depth = 0;
  for (let i = t.length - 1; i >= 0; i--) {
    if (t[i] === ')') depth++;
    else if (t[i] === '(' && --depth === 0) {
      return { head: t.slice(0, i).trim(), inner: t.slice(i + 1, -1).trim() };
    }
  }
  return null;
}

// '영문 (한글)' 또는 '한글 (영문)' 형태의 제목을 영문과 국문으로 나눈다.
export function splitEnglishTitle(title: string): { en: string; ko: string } {
  const t = title.trim();
  const parts = splitTrailingParen(t);
  if (parts && parts.head && parts.inner) {
    const headKo = HANGUL.test(parts.head);
    const innerKo = HANGUL.test(parts.inner);
    if (innerKo && !headKo) return { en: parts.head, ko: parts.inner };
    if (headKo && !innerKo) return { en: parts.inner, ko: parts.head };
  }
  return HANGUL.test(t) ? { en: '', ko: t } : { en: t, ko: '' };
}

// 이름 비교용 정규화: 공백·구두점·괄호를 지우고 소문자로.
export function normalizeName(value: string): string {
  return value.replace(/[\s·・.,\-_'"’()[\]{}]/g, '').toLowerCase();
}

export function coordinateKey(
  lat: number | string | null | undefined,
  lng: number | string | null | undefined,
): string | null {
  const la = Number(lat);
  const lo = Number(lng);
  if (
    !lat ||
    !lng ||
    !Number.isFinite(la) ||
    !Number.isFinite(lo) ||
    la === 0 ||
    lo === 0
  ) {
    return null;
  }
  return `${la.toFixed(4)},${lo.toFixed(4)}`;
}

export type MatchCandidate = { id: number; titleKo: string };

// 같은 좌표에 있는 후보 중 국문 이름이 맞는 항목이 정확히 하나일 때만 연결한다.
// 확실하지 않으면 잘못된 영문을 붙이느니 비워 둔다.
export function pickMatch(
  koreanName: string,
  candidates: readonly MatchCandidate[],
): MatchCandidate | null {
  const target = normalizeName(koreanName);
  if (target.length < 2) return null;
  const hits = candidates.filter((c) => {
    const name = normalizeName(c.titleKo);
    return (
      name === target ||
      (name.length >= 2 && (name.includes(target) || target.includes(name)))
    );
  });
  return hits.length === 1 ? hits[0]! : null;
}

export type EnglishInput = {
  titleEn: string;
  addressEn: string | null;
  regionEn: string | null;
};

export function toEnglishInput(
  item: TourItem,
  regions: ReadonlyMap<string, string>,
): { koreanName: string; key: string | null; english: EnglishInput } | null {
  const { en, ko } = splitEnglishTitle(item.title ?? '');
  if (!en || !ko) return null;
  const address = [text(item.addr1), text(item.addr2)]
    .filter(Boolean)
    .join(' ');
  return {
    koreanName: ko,
    key: coordinateKey(item.mapy, item.mapx),
    english: {
      titleEn: en,
      addressEn: address || null,
      regionEn: resolveRegion(item.lDongRegnCd, address || null, regions),
    },
  };
}
