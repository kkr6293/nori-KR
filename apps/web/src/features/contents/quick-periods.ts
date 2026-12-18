// 빠른 기간 칩("Today", "This weekend" …)의 날짜 계산. 모두 한국 시간(KST) 기준 YYYY-MM-DD 문자열이다.

export type QuickPeriod = {
  key: string;
  label: string;
  from: string;
  to: string;
};

const DAY_MS = 24 * 60 * 60 * 1000;

// 지금 한국 날짜
export function kstToday(): string {
  return new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function addDays(iso: string, days: number): string {
  return new Date(Date.parse(`${iso}T00:00:00Z`) + days * DAY_MS)
    .toISOString()
    .slice(0, 10);
}

function endOfMonth(iso: string): string {
  const [y, m] = iso.split('-').map(Number) as [number, number];
  return new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
}

// today 기준 빠른 기간 목록
export function quickPeriods(today: string): QuickPeriod[] {
  const dow = new Date(`${today}T00:00:00Z`).getUTCDay(); // 0 일요일 ~ 6 토요일
  // 이번 주말: 평일이면 다가오는 토·일, 토요일이면 토·일, 일요일이면 오늘 하루
  const weekendFrom = dow === 0 || dow === 6 ? today : addDays(today, 6 - dow);
  const weekendTo = dow === 0 ? today : addDays(weekendFrom, 1);

  return [
    { key: 'today', label: 'Today', from: today, to: today },
    { key: 'weekend', label: 'This weekend', from: weekendFrom, to: weekendTo },
    { key: 'week', label: 'Next 7 days', from: today, to: addDays(today, 6) },
    { key: 'month', label: 'This month', from: today, to: endOfMonth(today) },
  ];
}
