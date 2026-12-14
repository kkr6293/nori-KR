// TourAPI 응답 항목을 DB에 저장할 형태로 바꾸는 순수 함수 모음.

export type TourItem = Record<string, string | undefined>;

export type ContentInput = {
  sourceId: string;
  sourceType: number;
  category: 'place' | 'event';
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
    category: isEvent ? 'event' : 'place',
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
