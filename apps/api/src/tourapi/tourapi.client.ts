import type { TourItem } from './tourapi.mapper.js';

const BASE = 'https://apis.data.go.kr/B551011/';
export type TourService = 'KorService2' | 'EngService2';

export const PAGE_SIZE = 1000;
const MIN_GAP_MS = 300;

export class TourApiError extends Error {}
// 일일 호출 한도에 가까워져서 중단해야 할 때
export class TourApiQuotaError extends TourApiError {}

type Page = { items: TourItem[]; totalCount: number };

// 한국관광공사 국문 관광정보 서비스(KorService2) 클라이언트.
// 인증키가 들어간 요청 주소는 오류 메시지나 로그에 절대 남기지 않는다.
export class TourApiClient {
  private remaining: number | null = null;
  calls = 0;
  // 순간 호출 제한(429)을 피하려고 요청 시작 간격을 둔다.
  private nextSlot = 0;

  constructor(
    private readonly serviceKey: string,
    // 남은 호출 수가 이 값 이하가 되면 더 호출하지 않는다.
    private readonly reserve = 20,
    private readonly service: TourService = 'KorService2',
  ) {}

  get remainingCalls(): number | null {
    return this.remaining;
  }

  async request(
    path: string,
    params: Record<string, string | number>,
  ): Promise<Page> {
    if (this.remaining !== null && this.remaining <= this.reserve) {
      throw new TourApiQuotaError(
        `일일 호출 한도에 가깝습니다. (남은 호출 ${this.remaining}회)`,
      );
    }

    const query = new URLSearchParams({
      serviceKey: this.serviceKey,
      MobileOS: 'ETC',
      MobileApp: 'Nori',
      _type: 'json',
      ...Object.fromEntries(
        Object.entries(params).map(([k, v]) => [k, String(v)]),
      ),
    });
    const body = await this.fetchWithRetry(
      `${BASE}${this.service}/${path}?${query}`,
    );
    return parsePage(body);
  }

  // 전체 페이지를 순서대로 가져온다. 중간에 실패하면 예외가 나므로 일부만 받은 상태로 끝나지 않는다.
  async fetchAll(
    path: string,
    params: Record<string, string | number>,
  ): Promise<TourItem[]> {
    const all: TourItem[] = [];
    for (let pageNo = 1; ; pageNo++) {
      const page = await this.request(path, {
        ...params,
        numOfRows: PAGE_SIZE,
        pageNo,
      });
      all.push(...page.items);
      if (page.items.length === 0 || all.length >= page.totalCount) break;
    }
    return all;
  }

  // 시·도 코드 -> 이름 (예: '11' -> '서울특별시')
  async fetchRegions(): Promise<Map<string, string>> {
    const items = await this.fetchAll('ldongCode2', { lDongListYn: 'N' });
    const regions = new Map<string, string>();
    for (const item of items) {
      if (item.code && item.name) regions.set(item.code, item.name);
    }
    return regions;
  }

  private async fetchWithRetry(url: string, attempts = 5): Promise<string> {
    let lastStatus = 0;
    for (let attempt = 1; attempt <= attempts; attempt++) {
      const wait = Math.max(0, this.nextSlot - Date.now());
      this.nextSlot = Date.now() + wait + MIN_GAP_MS;
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
        this.calls += 1;
        const remaining = Number(res.headers.get('x-ratelimit-remaining'));
        if (
          res.headers.has('x-ratelimit-remaining') &&
          Number.isFinite(remaining)
        ) {
          this.remaining = remaining;
        }
        lastStatus = res.status;
        if (res.ok) return await res.text();
        if (res.status < 500 && res.status !== 429) break;
      } catch {
        // 네트워크 오류·타임아웃은 재시도한다.
      }
      // 순간 호출 제한(429)에 걸리면 점점 길게 기다린다.
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
    throw new TourApiError(
      `TourAPI 요청에 실패했습니다. (HTTP ${lastStatus || '연결 실패'})`,
    );
  }
}

// 응답 본문을 해석한다. 결과가 없으면 items가 빈 문자열이고, 1건이면 배열이 아닌 객체로 온다.
export function parsePage(body: string): Page {
  let json: unknown;
  try {
    json = JSON.parse(body);
  } catch {
    // 인증키 오류 등은 JSON이 아닌 XML로 온다.
    const reason = /<returnAuthMsg>([^<]+)</.exec(body)?.[1];
    throw new TourApiError(
      `TourAPI가 JSON이 아닌 응답을 보냈습니다.${reason ? ` (${reason})` : ''}`,
    );
  }

  const response = (json as { response?: { header?: Header; body?: Body } })
    .response;
  const code = response?.header?.resultCode;
  if (code !== '0000') {
    throw new TourApiError(
      `TourAPI 오류: ${code ?? '알 수 없음'} ${response?.header?.resultMsg ?? ''}`.trim(),
    );
  }

  const rawItems = response?.body?.items;
  const item =
    typeof rawItems === 'object' && rawItems !== null
      ? rawItems.item
      : undefined;
  const items = Array.isArray(item) ? item : item ? [item] : [];
  return { items, totalCount: Number(response?.body?.totalCount ?? 0) };
}

type Header = { resultCode?: string; resultMsg?: string };
type Body = {
  items?: '' | { item?: TourItem | TourItem[] };
  totalCount?: number | string;
};
