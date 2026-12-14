export enum EventStatusValue {
  UPCOMING = 'upcoming',
  ONGOING = 'ongoing',
  ENDED = 'ended',
}

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

// 한국 시간(KST) 기준 오늘 날짜 (YYYY-MM-DD)
export function kstToday(now: Date = new Date()): string {
  return new Date(now.getTime() + KST_OFFSET_MS).toISOString().slice(0, 10);
}

// 행사 상태. 날짜는 YYYY-MM-DD 문자열이라 사전순 비교가 날짜 비교와 같다.
// - 종료일 다음 날 0시부터 종료 (종료일 당일까지는 진행 중)
// - 종료일이 없으면 시작일 하루만 진행
export function eventStatus(
  startDate: string | null,
  endDate: string | null,
  today: string,
): EventStatusValue | null {
  if (!startDate) return null;
  const lastDay = endDate ?? startDate;
  if (today < startDate) return EventStatusValue.UPCOMING;
  if (today > lastDay) return EventStatusValue.ENDED;
  return EventStatusValue.ONGOING;
}
