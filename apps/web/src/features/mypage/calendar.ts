// 달력 계산(순수 함수). 날짜는 모두 'YYYY-MM-DD' 달력 날짜라 UTC로 계산해도 시간대 영향이 없다.
export type CalendarEvent = {
  id: number;
  title: string;
  start: string;
  end: string;
};

export type Bar = CalendarEvent & {
  // 그 주에서의 시작 칸(1~7)과 차지하는 칸 수, 몇 번째 줄인지(0부터)
  column: number;
  span: number;
  lane: number;
  // 앞 주에서 이어지는지, 다음 주로 이어지는지(막대 끝 모양)
  continuesBefore: boolean;
  continuesAfter: boolean;
};

const DAY_MS = 24 * 60 * 60 * 1000;
const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);

// month는 'YYYY-MM'. 일요일부터 시작하는 주 단위 날짜 목록.
export function monthWeeks(month: string): string[][] {
  const [y, m] = month.split('-').map(Number) as [number, number];
  const first = Date.UTC(y, m - 1, 1);
  const last = Date.UTC(y, m, 0);
  const start = first - new Date(first).getUTCDay() * DAY_MS;
  const weeks: string[][] = [];
  for (let day = start; day <= last; day += 7 * DAY_MS) {
    weeks.push(Array.from({ length: 7 }, (_, i) => iso(day + i * DAY_MS)));
  }
  return weeks;
}

export function shiftMonth(month: string, step: number): string {
  const [y, m] = month.split('-').map(Number) as [number, number];
  return iso(Date.UTC(y, m - 1 + step, 1)).slice(0, 7);
}

// 한 주에 걸치는 일정을 겹치지 않게 줄에 배치한다. 먼저 시작하고 긴 일정이 위에 온다.
export function weekBars(week: string[], events: CalendarEvent[]): Bar[] {
  const from = week[0]!;
  const to = week[6]!;
  const laneEnds: number[] = [];
  return events
    .filter((e) => e.start <= to && e.end >= from)
    .sort(
      (a, b) => a.start.localeCompare(b.start) || b.end.localeCompare(a.end),
    )
    .map((e) => {
      const column = e.start <= from ? 1 : week.indexOf(e.start) + 1;
      const last = e.end >= to ? 7 : week.indexOf(e.end) + 1;
      const free = laneEnds.findIndex((end) => end < column);
      const lane = free === -1 ? laneEnds.length : free;
      laneEnds[lane] = last;
      return {
        ...e,
        column,
        span: last - column + 1,
        lane,
        continuesBefore: e.start < from,
        continuesAfter: e.end > to,
      };
    });
}
