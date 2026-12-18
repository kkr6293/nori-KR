import type { SyncSummary } from './tourapi.sync.js';

export type SyncOutcome =
  | { status: 'success'; seconds: number; summary: SyncSummary }
  | { status: 'skipped'; seconds: number; reason: string }
  | { status: 'failed'; seconds: number; error: string };

// 로그 수집기(예: CloudWatch)가 한 줄로 읽도록 JSON 한 줄로 만든다.
export function toLogLine(outcome: SyncOutcome, at: Date = new Date()): string {
  return JSON.stringify({
    event: 'tourapi-sync',
    at: at.toISOString(),
    ...outcome,
  });
}

// 사람이 읽는 알림 문구. 실패는 눈에 띄게, 성공은 짧게 쓴다.
export function toMessage(outcome: SyncOutcome): string {
  if (outcome.status === 'failed') {
    return `[Nori] TourAPI 수집 실패 (${outcome.seconds}초): ${outcome.error}`;
  }
  if (outcome.status === 'skipped') {
    return `[Nori] TourAPI 수집 건너뜀: ${outcome.reason}`;
  }
  const s = outcome.summary;
  return (
    `[Nori] TourAPI 수집 완료 (${outcome.seconds}초): ` +
    `추가 ${s.created}, 갱신 ${s.updated}, 비공개 ${s.hidden}, ` +
    `상세(설명·홈페이지·이용 정보) ${s.detailsFetched}건 받음(남은 ${s.detailsPending}건), 남은 호출 ${s.remainingCalls ?? '?'}회` +
    (s.translation
      ? `, 번역 ${s.translation.translated}건` +
        (s.translation.stoppedReason
          ? `(중단: ${s.translation.stoppedReason})`
          : '')
      : '')
  );
}

// 실패(또는 설정하면 성공)를 웹훅으로 알린다. 웹훅 자체가 실패해도 수집 결과는 바꾸지 않는다.
// Slack·Discord처럼 { text } / { content } 를 받는 주소를 모두 쓸 수 있도록 두 필드를 함께 보낸다.
export async function notify(
  url: string | undefined,
  outcome: SyncOutcome,
  options: { notifySuccess: boolean },
): Promise<void> {
  if (!url) return;
  if (outcome.status === 'success' && !options.notifySuccess) return;
  if (outcome.status === 'skipped') return;
  const message = toMessage(outcome);
  try {
    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: message, content: message }),
      signal: AbortSignal.timeout(10_000),
    });
  } catch (error) {
    console.error(
      '알림 전송 실패:',
      error instanceof Error ? error.message : error,
    );
  }
}
