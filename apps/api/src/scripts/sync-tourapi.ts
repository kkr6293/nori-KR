// TourAPI에서 여행지·행사를 수집해 DB에 반영한다.
// 실행: pnpm --filter api sync:tourapi
//
// 환경변수(모두 선택)
//   DETAIL_BUDGET          상세(설명·홈페이지·이용 정보) 호출 수 상한. 기본 600
//   DETAIL_ONLY=food       상세 호출을 맛집에만 씀
//   SKIP_ENGLISH=1         영문 서비스 반영을 건너뜀
//   TRANSLATE_BUDGET       Gemini 번역 호출 수 상한(호출 하나에 여러 항목). 기본 40, 0이면 번역 안 함. GEMINI_API_KEY가 있어야 한다
//   GEMINI_MIN_GAP_MS      Gemini 호출 사이 최소 간격(ms). 기본 7000(무료 분당 한도 대비)
//   SYNC_ALERT_WEBHOOK_URL 실패 시 알림을 보낼 웹훅 주소(Slack·Discord 호환). 없으면 알림 없음
//   SYNC_NOTIFY_SUCCESS=1  성공했을 때도 알림
//
// 정기 실행(매일 새벽 4시경 KST)은 이 스크립트를 스케줄러가 부르는 방식이다. docs/데이터모델.md의 "정기 실행" 절 참고.
// - 같은 데이터로 여러 번 실행해도 안전하다.
// - DB 락으로 동시에 두 번 돌지 않는다(이미 돌고 있으면 건너뛰고 정상 종료).
// - 마지막 줄에 결과를 JSON 한 줄로 남기고, 실패하면 종료 코드 1로 끝난다.
import { config } from '#config';
import { db } from '#prisma/db.js';
import { TourApiClient } from '../tourapi/tourapi.client.js';
import { withSyncLock } from '../tourapi/sync-lock.js';
import {
  notify,
  toLogLine,
  toMessage,
  type SyncOutcome,
} from '../tourapi/sync-report.js';
import { syncEnglish, syncTourApi } from '../tourapi/tourapi.sync.js';
import { GeminiTranslator } from '../translate/gemini.client.js';
import { translatePending } from '../translate/translate.sync.js';

const started = Date.now();
const seconds = () => Math.round((Date.now() - started) / 1000);
const log = (message: string) => console.log(message);

async function run(key: string): Promise<SyncOutcome> {
  const detailBudget = Number(process.env.DETAIL_BUDGET ?? 600);
  const result = await withSyncLock(async () => {
    const summary = await syncTourApi({
      client: new TourApiClient(key),
      detailBudget: Number.isFinite(detailBudget) ? detailBudget : 600,
      detailOnly: process.env.DETAIL_ONLY === 'food' ? 'food' : undefined,
      log,
    });

    // 영문은 국문 저장이 끝난 뒤에 채운다. 영문 서비스가 실패해도 국문 결과는 이미 저장되어 있다.
    if (process.env.SKIP_ENGLISH !== '1') {
      const english = await syncEnglish(
        new TourApiClient(key, 20, 'EngService2'),
        log,
      );
      log(`영문 반영 완료 ${JSON.stringify(english)}`);
    }

    // 설명 영어 번역(Gemini). 키가 없거나 TRANSLATE_BUDGET=0이면 건너뛴다.
    // 번역이 실패해도 수집은 성공으로 끝나고, 이유는 결과 문구에 남는다.
    const translateBudget = Number(process.env.TRANSLATE_BUDGET ?? 40);
    if (config.GEMINI_API_KEY && translateBudget > 0) {
      summary.translation = await translatePending({
        translator: new GeminiTranslator({
          apiKey: config.GEMINI_API_KEY,
          model: config.GEMINI_MODEL,
          minGapMs: Number(process.env.GEMINI_MIN_GAP_MS ?? 7000),
        }),
        budget: translateBudget,
        log,
      });
      log(`번역 완료 ${JSON.stringify(summary.translation)}`);
    } else {
      log('번역 건너뜀(GEMINI_API_KEY가 없거나 TRANSLATE_BUDGET=0)');
    }
    return summary;
  });

  if (!result.locked) {
    return {
      status: 'skipped',
      seconds: seconds(),
      reason: '다른 수집이 이미 실행 중입니다.',
    };
  }
  return { status: 'success', seconds: seconds(), summary: result.value };
}

async function main(): Promise<SyncOutcome> {
  if (!config.TOURAPI_KEY) {
    return {
      status: 'failed',
      seconds: 0,
      error:
        'TOURAPI_KEY가 없습니다. apps/api/env/.env.development(운영은 환경변수)에 인증키를 넣어 주세요.',
    };
  }
  try {
    return await run(config.TOURAPI_KEY);
  } catch (error) {
    return {
      status: 'failed',
      seconds: seconds(),
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

const outcome = await main();
console.log(toMessage(outcome));
console.log(toLogLine(outcome));
await notify(process.env.SYNC_ALERT_WEBHOOK_URL, outcome, {
  notifySuccess: process.env.SYNC_NOTIFY_SUCCESS === '1',
});
await db.close();
if (outcome.status === 'failed') process.exitCode = 1;
