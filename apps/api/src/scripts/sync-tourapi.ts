// TourAPI에서 여행지·행사를 수집해 DB에 반영한다.
// 실행: pnpm --filter api sync:tourapi   (환경변수 DETAIL_BUDGET으로 상세 호출 수 조정, 기본 600)
// 같은 데이터로 여러 번 실행해도 안전하다. 정기 실행(Cron) 방식은 팀 확정 전이라 아직 연결하지 않았다.
import { config } from '#config';
import { db } from '#prisma/db.js';
import { TourApiClient } from '../tourapi/tourapi.client.js';
import { syncEnglish, syncTourApi } from '../tourapi/tourapi.sync.js';

if (!config.TOURAPI_KEY) {
  console.error(
    'TOURAPI_KEY가 없습니다. apps/api/env/.env.development에 인증키를 넣어 주세요.',
  );
  process.exit(1);
}

const detailBudget = Number(process.env.DETAIL_BUDGET ?? 600);
const started = Date.now();

try {
  const summary = await syncTourApi({
    client: new TourApiClient(config.TOURAPI_KEY),
    detailBudget: Number.isFinite(detailBudget) ? detailBudget : 600,
    log: (message) => console.log(message),
  });
  console.log('수집 완료', {
    ...summary,
    seconds: Math.round((Date.now() - started) / 1000),
  });

  // 영문은 국문 저장이 끝난 뒤에 채운다. 영문 서비스가 실패해도 국문 결과는 이미 저장되어 있다.
  // 영문만 건너뛰려면 SKIP_ENGLISH=1.
  if (process.env.SKIP_ENGLISH !== '1') {
    const english = await syncEnglish(
      new TourApiClient(config.TOURAPI_KEY, 20, 'EngService2'),
      (message) => console.log(message),
    );
    console.log('영문 반영 완료', english);
  }
} catch (error) {
  console.error('수집 실패:', error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await db.close();
}
