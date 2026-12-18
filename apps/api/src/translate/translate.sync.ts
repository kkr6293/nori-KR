import { and, or } from '@prisma/orm-postgres/orm-client';
import { db } from '#prisma/db.js';
import { kstToday } from '../contents/event-status.js';
import {
  GeminiError,
  GeminiQuotaError,
  type GeminiTranslator,
} from './gemini.client.js';
import {
  MAX_BATCH_ITEMS,
  buildBatches,
  type TranslateItem,
} from './translate.logic.js';

export type TranslateSummary = {
  translated: number;
  // 응답에서 빠지거나 어긋나 다음 실행으로 넘어간 항목
  skipped: number;
  calls: number;
  // 한도·오류로 중간에 멈췄을 때의 이유
  stoppedReason: string | null;
};

type Row = { id: number; overviewKo: string | null };

// 설명을 영어로 번역해 overviewEn에 저장한다(자동 번역, translatedAt이 비어 있는 항목이 대상).
// 범위: 예정·진행 중 행사 -> 이미지 있는 여행지. 종료된 행사와 이미지 없는 여행지는 번역하지 않는다.
// budget은 Gemini 호출 수다(호출 하나에 여러 항목을 묶는다). 한도에 걸리면 멈추고 남은 항목은 다음 실행에 이어서 한다.
export async function translatePending({
  translator,
  budget,
  log = () => {},
}: {
  translator: GeminiTranslator;
  budget: number;
  log?: (message: string) => void;
}): Promise<TranslateSummary> {
  const summary: TranslateSummary = {
    translated: 0,
    skipped: 0,
    calls: 0,
    stoppedReason: null,
  };
  const today = kstToday();

  const groups: (() => PromiseLike<Row[]>)[] = [
    () =>
      db.orm.public.Content.where((c) => c.category.eq('event'))
        .where((c) =>
          or(
            c.endDate.gte(today),
            and(c.endDate.isNull(), c.startDate.gte(today)),
          ),
        )
        .where((c) => c.isPublic.eq(true))
        .where((c) => c.overviewKo.isNotNull())
        .where((c) => c.translatedAt.isNull())
        .orderBy([(c) => c.startDate.asc({ nulls: 'last' }), (c) => c.id.asc()])
        .limit(budget * MAX_BATCH_ITEMS)
        .all(),
    () =>
      db.orm.public.Content.where((c) => c.category.eq('place'))
        .where((c) => c.imageUrl.isNotNull())
        .where((c) => c.isPublic.eq(true))
        .where((c) => c.overviewKo.isNotNull())
        .where((c) => c.translatedAt.isNull())
        .orderBy([
          (c) => c.sourceModifiedAt.desc({ nulls: 'last' }),
          (c) => c.id.desc(),
        ])
        .limit(budget * MAX_BATCH_ITEMS)
        .all(),
  ];

  let left = budget;
  try {
    for (const group of groups) {
      if (left <= 0) break;
      const rows = await group();
      const items: TranslateItem[] = rows.flatMap((r) =>
        r.overviewKo ? [{ id: r.id, text: r.overviewKo }] : [],
      );
      for (const batch of buildBatches(items).slice(0, left)) {
        left -= 1;
        const result = await translator.translate(batch);
        for (const [id, en] of result) {
          await db.orm.public.Content.where({ id }).update({
            overviewEn: en,
            translatedAt: new Date(),
          });
          summary.translated += 1;
        }
        summary.skipped += batch.length - result.size;
      }
    }
  } catch (error) {
    if (!(error instanceof GeminiError)) throw error;
    // 한도에 걸리거나 키·모델이 잘못돼도 이미 저장한 번역과 수집 결과는 그대로 둔다.
    summary.stoppedReason =
      error instanceof GeminiQuotaError
        ? `한도: ${error.message}`
        : error.message;
    log(summary.stoppedReason);
  }

  summary.calls = translator.calls;
  return summary;
}

export async function countUntranslated(): Promise<number> {
  const { total } = await db.orm.public.Content.where((c) =>
    c.isPublic.eq(true),
  )
    .where((c) => c.overviewKo.isNotNull())
    .where((c) => c.translatedAt.isNull())
    .aggregate((a) => ({ total: a.count() }));
  return total;
}
