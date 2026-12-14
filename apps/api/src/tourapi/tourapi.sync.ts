import { db } from '#prisma/db.js';
import { TourApiQuotaError, type TourApiClient } from './tourapi.client.js';
import {
  EVENT_TYPE_ID,
  PLACE_TYPE_IDS,
  cleanOverview,
  toContentInput,
  type ContentInput,
  type TourItem,
} from './tourapi.mapper.js';

export type SyncOptions = {
  client: TourApiClient;
  // 상세(설명) 호출에 쓸 최대 횟수. 일일 한도 1,000회에서 목록 수집(약 20회)을 뺀 값 이하로 둔다.
  detailBudget: number;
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
};

type ExistingRow = {
  id: number;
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
    await syncDetails(client, detailBudget, summary, log);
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
  category: 'place' | 'event';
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

  const rows = (await db.orm.public.Content.where({
    category,
    sourceType,
  }).all()) as ExistingRow[];
  const existing = new Map(rows.map((r) => [r.sourceId, r]));

  await runPool([...inputs.values()], 20, async (input) => {
    const current = existing.get(input.sourceId);
    if (!current) {
      await db.orm.public.Content.create(input);
      summary.created += 1;
    } else if (
      !current.isPublic ||
      !sameTime(current.sourceModifiedAt, input.sourceModifiedAt)
    ) {
      // 원본이 바뀌었으면 설명도 다시 가져오도록 표시를 지운다. 이미 받은 설명(overviewKo)은 새 값이 오기 전까지 둔다.
      await db.orm.public.Content.where({ id: current.id }).update({
        ...input,
        isPublic: true,
        detailSyncedAt: null,
      });
      summary.updated += 1;
    } else {
      summary.unchanged += 1;
    }
  });

  // 목록에서 사라진 항목은 비공개로 바꾼다. 데이터는 지우지 않는다(댓글 보존).
  const gone = rows.filter(
    (r) =>
      r.isPublic &&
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

// 상세가 필요한 항목을 우선순위대로 가져온다: 행사 -> 이미지 있는 여행지 -> 나머지 여행지.
async function syncDetails(
  client: TourApiClient,
  budget: number,
  summary: SyncSummary,
  log: (m: string) => void,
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
  ];

  let left = budget;
  for (const group of groups) {
    if (left <= 0) break;
    const pending = await group()
      .where((c) => c.isPublic.eq(true))
      .where((c) => c.detailSyncedAt.isNull())
      .orderBy([
        (c) => c.sourceModifiedAt.desc({ nulls: 'last' }),
        (c) => c.id.desc(),
      ])
      .limit(left)
      .all();

    await runPool(pending, 2, async (row) => {
      const page = await client.request('detailCommon2', {
        contentId: row.sourceId,
      });
      const overview = cleanOverview(page.items[0]?.overview);
      // 상세가 없는 항목도 처리됨으로 표시해서 매번 다시 호출하지 않는다.
      await db.orm.public.Content.where({ id: row.id }).update({
        ...(overview ? { overviewKo: overview } : {}),
        detailSyncedAt: new Date(),
      });
      summary.detailsFetched += 1;
    });
    left -= pending.length;
    log(`상세 ${pending.length}건 처리`);
  }
}

async function countPendingDetails(): Promise<number> {
  const { total } = await db.orm.public.Content.where((c) =>
    c.isPublic.eq(true),
  )
    .where((c) => c.detailSyncedAt.isNull())
    .aggregate((a) => ({ total: a.count() }));
  return total;
}
