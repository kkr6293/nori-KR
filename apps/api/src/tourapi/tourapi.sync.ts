import { or } from '@prisma/orm-postgres/orm-client';
import { db } from '#prisma/db.js';
import type { TranslateSummary } from '../translate/translate.sync.js';
import { TourApiQuotaError, type TourApiClient } from './tourapi.client.js';
import {
  ENG_FOOD_TYPE_ID,
  ENG_PLACE_TYPE_IDS,
  EVENT_TYPE_ID,
  FOOD_TYPE_ID,
  PLACE_TYPE_IDS,
  cleanOverview,
  coordinateKey,
  extractHomepage,
  parseKogl,
  toIntroFields,
  pickMatch,
  toEnglishInput,
  type EnglishInput,
  toContentInput,
  type ContentInput,
  type TourItem,
} from './tourapi.mapper.js';

export type SyncOptions = {
  client: TourApiClient;
  // 상세(설명·홈페이지·이용 정보) 호출에 쓸 최대 횟수. 일일 한도 1,000회에서 목록 수집(약 20회)을 뺀 값 이하로 둔다.
  detailBudget: number;
  // 지정하면 상세 조회를 맛집에만 쓴다.
  detailOnly?: 'food' | undefined;
  log?: (message: string) => void;
};

export type SyncSummary = {
  created: number;
  updated: number;
  unchanged: number;
  skipped: number;
  hidden: number;
  detailsFetched: number;
  detailsPending: number;
  calls: number;
  remainingCalls: number | null;
  // 영어 자동 번역 결과. 키가 없거나 번역을 끄면 없다.
  translation?: TranslateSummary;
};

type ExistingRow = {
  id: number;
  sourceType: number;
  sourceId: string;
  sourceModifiedAt: Date | null;
  isPublic: boolean;
  startDate: string | null;
};

const EVENT_WINDOW_DAYS = 365;

// 한 번에 너무 많은 쿼리를 보내지 않도록 동시 실행 수를 제한한다.
async function runPool<T>(
  items: T[],
  size: number,
  task: (item: T) => Promise<void>,
) {
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (next < items.length) await task(items[next++]!);
    }),
  );
}

const sameTime = (a: Date | null, b: Date | null) =>
  (a?.getTime() ?? null) === (b?.getTime() ?? null);

// 목록을 동기화한 뒤, 남은 호출 예산으로 상세(설명)를 채운다.
// 같은 데이터로 여러 번 실행해도 결과가 같다.
export async function syncTourApi({
  client,
  detailBudget,
  detailOnly,
  log = () => {},
}: SyncOptions): Promise<SyncSummary> {
  const summary: SyncSummary = {
    created: 0,
    updated: 0,
    unchanged: 0,
    skipped: 0,
    hidden: 0,
    detailsFetched: 0,
    detailsPending: 0,
    calls: 0,
    remainingCalls: null,
  };

  const regions = await client.fetchRegions();
  log(`시·도 코드 ${regions.size}개`);

  for (const typeId of PLACE_TYPE_IDS) {
    const items = await client.fetchAll('areaBasedList2', {
      contentTypeId: typeId,
    });
    log(`여행지(유형 ${typeId}) ${items.length}건 수신`);
    await syncList({
      category: 'place',
      sourceType: typeId,
      items,
      regions,
      summary,
      windowStart: null,
    });
  }

  const foods = await client.fetchAll('areaBasedList2', {
    contentTypeId: FOOD_TYPE_ID,
  });
  log(`맛집(유형 ${FOOD_TYPE_ID}) ${foods.length}건 수신`);
  await syncList({
    category: 'food',
    sourceType: FOOD_TYPE_ID,
    items: foods,
    regions,
    summary,
    windowStart: null,
  });

  const windowStart = new Date(
    Date.now() - EVENT_WINDOW_DAYS * 24 * 60 * 60 * 1000,
  )
    .toISOString()
    .slice(0, 10);
  const events = await client.fetchAll('searchFestival2', {
    eventStartDate: windowStart.replaceAll('-', ''),
  });
  log(`행사 ${events.length}건 수신 (${windowStart} 이후 시작)`);
  await syncList({
    category: 'event',
    sourceType: EVENT_TYPE_ID,
    items: events,
    regions,
    summary,
    windowStart,
  });

  try {
    await syncDetails(client, detailBudget, summary, log, detailOnly);
  } catch (error) {
    // 호출 한도에 걸려도 목록 동기화 결과는 이미 저장되었으므로 요약을 돌려준다.
    if (!(error instanceof TourApiQuotaError)) throw error;
    log(error.message);
  }

  summary.detailsPending = await countPendingDetails();
  summary.calls = client.calls;
  summary.remainingCalls = client.remainingCalls;
  return summary;
}

async function syncList(args: {
  category: 'place' | 'event' | 'food';
  sourceType: number;
  items: TourItem[];
  regions: ReadonlyMap<string, string>;
  summary: SyncSummary;
  // 행사는 이 날짜 이후에 시작한 것만 조회하므로, 그 이전 행사는 목록에 없어도 비공개로 바꾸지 않는다.
  windowStart: string | null;
}) {
  const { category, sourceType, items, regions, summary, windowStart } = args;

  const inputs = new Map<string, ContentInput>();
  for (const item of items) {
    const input = toContentInput(item, regions);
    if (input && input.sourceType === sourceType)
      inputs.set(input.sourceId, input);
    else summary.skipped += 1;
  }

  // 고유 키가 (category, sourceId)이므로 유형(12/14)과 무관하게 카테고리 전체에서 찾는다.
  // 원본에서 유형이 12 <-> 14로 옮겨진 항목을 새 항목으로 착각해 중복 오류가 나지 않게 한다.
  const rows = (await db.orm.public.Content.where({
    category,
  }).all()) as ExistingRow[];
  const existing = new Map(rows.map((r) => [r.sourceId, r]));

  await runPool([...inputs.values()], 20, async (input) => {
    const current = existing.get(input.sourceId);
    if (!current) {
      await db.orm.public.Content.create(input);
      summary.created += 1;
    } else if (
      !current.isPublic ||
      current.sourceType !== input.sourceType ||
      !sameTime(current.sourceModifiedAt, input.sourceModifiedAt)
    ) {
      // 원본이 바뀌었으면 설명·이용 정보도 다시 가져오도록 표시를 지운다. 이미 받은 설명(overviewKo)은 새 값이 오기 전까지 둔다.
      await db.orm.public.Content.where({ id: current.id }).update({
        ...input,
        isPublic: true,
        detailSyncedAt: null,
        introSyncedAt: null,
      });
      summary.updated += 1;
    } else {
      summary.unchanged += 1;
    }
  });

  // 목록에서 사라진 항목은 비공개로 바꾼다. 데이터는 지우지 않는다(댓글 보존).
  // 이번에 받은 유형의 목록에서 사라진 항목만 대상이다(다른 유형으로 옮겨진 항목은 그쪽 목록에서 살아난다).
  const gone = rows.filter(
    (r) =>
      r.isPublic &&
      r.sourceType === sourceType &&
      !inputs.has(r.sourceId) &&
      (windowStart === null ||
        (r.startDate !== null && r.startDate >= windowStart)),
  );
  for (let i = 0; i < gone.length; i += 500) {
    const ids = gone.slice(i, i + 500).map((r) => r.id);
    await db.orm.public.Content.where((c) => c.id.in(ids)).updateAll({
      isPublic: false,
    });
  }
  summary.hidden += gone.length;
}

// 설명·홈페이지(detailCommon2)와 이용 정보(detailIntro2) 중 하나라도 없으면 가져올 상세가 남은 항목이다.
// 항목 하나에 필요한 호출 수(0~2회). 설명·홈페이지와 이용 정보는 각각 1회씩 부른다.
const callCost = (row: {
  detailSyncedAt: Date | null;
  introSyncedAt: Date | null;
}) => (row.detailSyncedAt ? 0 : 1) + (row.introSyncedAt ? 0 : 1);

// 상세가 필요한 항목을 우선순위대로 가져온다: 행사 -> 이미지 있는 여행지 -> 나머지 여행지 -> 맛집.
// budget은 항목 수가 아니라 호출 수다(항목당 최대 2회).
async function syncDetails(
  client: TourApiClient,
  budget: number,
  summary: SyncSummary,
  log: (m: string) => void,
  only?: 'food',
) {
  const groups = [
    () => db.orm.public.Content.where((c) => c.category.eq('event')),
    () =>
      db.orm.public.Content.where((c) => c.category.eq('place')).where((c) =>
        c.imageUrl.isNotNull(),
      ),
    () =>
      db.orm.public.Content.where((c) => c.category.eq('place')).where((c) =>
        c.imageUrl.isNull(),
      ),
    () => db.orm.public.Content.where((c) => c.category.eq('food')),
  ];

  let left = budget;
  // 맛집 묶음은 맨 마지막이다.
  for (const group of only ? groups.slice(-1) : groups) {
    if (left <= 0) break;
    const candidates = await group()
      .where((c) => c.isPublic.eq(true))
      .where((c) => or(c.detailSyncedAt.isNull(), c.introSyncedAt.isNull()))
      .orderBy([
        (c) => c.sourceModifiedAt.desc({ nulls: 'last' }),
        (c) => c.id.desc(),
      ])
      .limit(left)
      .all();

    // 호출 예산 안에 들어가는 만큼만 처리한다.
    const pending: typeof candidates = [];
    let cost = 0;
    for (const row of candidates) {
      const c = callCost(row);
      if (cost + c > left) break;
      pending.push(row);
      cost += c;
    }

    await runPool(pending, 2, async (row) => {
      const update: Record<string, unknown> = {};
      if (!row.detailSyncedAt) {
        const page = await client.request('detailCommon2', {
          contentId: row.sourceId,
        });
        const overview = cleanOverview(page.items[0]?.overview);
        if (overview) {
          update.overviewKo = overview;
          // 설명이 바뀌었으니 영어 번역도 다시 한다. 이미 있는 번역(overviewEn)은 새 번역이 올 때까지 둔다.
          update.translatedAt = null;
        }
        update.homepage = extractHomepage(page.items[0]?.homepage);
        // 유형이 없는 이미지는 0으로 적어 "확인했지만 없음"을 구분한다(비어 있으면 아직 모름).
        update.imageKogl = parseKogl(page.items[0]?.cpyrhtDivCd) ?? 0;
        // 상세가 없는 항목도 처리됨으로 표시해서 매번 다시 호출하지 않는다.
        update.detailSyncedAt = new Date();
      }
      if (!row.introSyncedAt) {
        const page = await client.request('detailIntro2', {
          contentId: row.sourceId,
          contentTypeId: row.sourceType,
        });
        Object.assign(
          update,
          toIntroFields(row.sourceType, page.items[0] ?? {}),
        );
        update.introSyncedAt = new Date();
      }
      await db.orm.public.Content.where({ id: row.id }).update(update);
      summary.detailsFetched += 1;
    });
    left -= cost;
    log(`상세 ${pending.length}건 처리(호출 ${cost}회)`);
  }
}

async function countPendingDetails(): Promise<number> {
  const { total } = await db.orm.public.Content.where((c) =>
    c.isPublic.eq(true),
  )
    .where((c) => or(c.detailSyncedAt.isNull(), c.introSyncedAt.isNull()))
    .aggregate((a) => ({ total: a.count() }));
  return total;
}

export type EnglishSummary = {
  received: number;
  linked: number;
  updated: number;
  unmatched: number;
  calls: number;
  remainingCalls: number | null;
};

type EnglishRow = {
  id: number;
  category: 'place' | 'event' | 'food';
  titleKo: string;
  titleEn: string | null;
  addressEn: string | null;
  regionEn: string | null;
  latitude: number | null;
  longitude: number | null;
};

// 영문 서비스에서 제목·주소·지역을 가져와 국문 항목에 채운다.
// 영문 서비스는 콘텐츠 ID가 국문과 달라서, 같은 좌표(소수 넷째 자리)에 있고 국문 이름이 맞는 항목만 연결한다.
// 설명(overviewEn)은 영문 콘텐츠 ID를 저장할 곳이 없어서 아직 가져오지 않는다.
export async function syncEnglish(
  client: TourApiClient,
  log: (m: string) => void = () => {},
): Promise<EnglishSummary> {
  const summary: EnglishSummary = {
    received: 0,
    linked: 0,
    updated: 0,
    unmatched: 0,
    calls: 0,
    remainingCalls: null,
  };
  const regions = await client.fetchRegions();

  const windowStart = new Date(
    Date.now() - EVENT_WINDOW_DAYS * 24 * 60 * 60 * 1000,
  )
    .toISOString()
    .slice(0, 10)
    .replaceAll('-', '');
  const batches: Array<{
    category: 'place' | 'event' | 'food';
    items: TourItem[];
  }> = [];
  for (const typeId of ENG_PLACE_TYPE_IDS) {
    batches.push({
      category: 'place',
      items: await client.fetchAll('areaBasedList2', { contentTypeId: typeId }),
    });
  }
  batches.push({
    category: 'food',
    items: await client.fetchAll('areaBasedList2', {
      contentTypeId: ENG_FOOD_TYPE_ID,
    }),
  });
  batches.push({
    category: 'event',
    items: await client.fetchAll('searchFestival2', {
      eventStartDate: windowStart,
    }),
  });
  summary.received = batches.reduce((n, b) => n + b.items.length, 0);
  log(`영문 ${summary.received}건 수신`);

  const rows = (await db.orm.public.Content.where((c) =>
    c.isPublic.eq(true),
  ).all()) as EnglishRow[];
  const index = new Map<string, EnglishRow[]>();
  for (const row of rows) {
    const key = coordinateKey(row.latitude, row.longitude);
    if (!key) continue;
    const list = index.get(`${row.category}|${key}`) ?? [];
    list.push(row);
    index.set(`${row.category}|${key}`, list);
  }

  const updates = new Map<number, EnglishInput>();
  for (const { category, items } of batches) {
    for (const item of items) {
      const parsed = toEnglishInput(item, regions);
      const candidates = parsed?.key
        ? (index.get(`${category}|${parsed.key}`) ?? [])
        : [];
      const match = parsed ? pickMatch(parsed.koreanName, candidates) : null;
      if (!parsed || !match) {
        summary.unmatched += 1;
        continue;
      }
      // 한 국문 항목에 영문이 둘 이상 연결되면 먼저 온 것을 쓴다.
      if (!updates.has(match.id)) updates.set(match.id, parsed.english);
    }
  }
  summary.linked = updates.size;

  const byId = new Map(rows.map((r) => [r.id, r]));
  const changed = [...updates].filter(([id, e]) => {
    const row = byId.get(id)!;
    return (
      row.titleEn !== e.titleEn ||
      row.addressEn !== e.addressEn ||
      row.regionEn !== e.regionEn
    );
  });
  await runPool(changed, 20, async ([id, english]) => {
    await db.orm.public.Content.where({ id }).update(english);
    summary.updated += 1;
  });

  summary.calls = client.calls;
  summary.remainingCalls = client.remainingCalls;
  return summary;
}
