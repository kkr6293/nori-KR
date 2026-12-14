import {
  EventStatusValue,
  eventStatus,
  kstToday,
} from '../../src/contents/event-status.js';

describe('kstToday', () => {
  it('UTC 15:00 이후는 KST로 다음 날이다', () => {
    expect(kstToday(new Date('2026-12-14T14:59:59Z'))).toBe('2026-12-14');
    expect(kstToday(new Date('2026-12-14T15:00:00Z'))).toBe('2026-12-15');
  });
});

describe('eventStatus', () => {
  const today = '2026-12-14';

  it('시작일 전이면 예정', () => {
    expect(eventStatus('2026-12-15', '2026-12-20', today)).toBe(
      EventStatusValue.UPCOMING,
    );
  });

  it('시작일 당일과 종료일 당일은 진행 중', () => {
    expect(eventStatus('2026-12-14', '2026-12-20', today)).toBe(
      EventStatusValue.ONGOING,
    );
    expect(eventStatus('2026-12-01', '2026-12-14', today)).toBe(
      EventStatusValue.ONGOING,
    );
  });

  it('종료일 다음 날부터 종료', () => {
    expect(eventStatus('2026-12-01', '2026-12-13', today)).toBe(
      EventStatusValue.ENDED,
    );
  });

  it('종료일이 없으면 시작일 하루만 진행', () => {
    expect(eventStatus('2026-12-14', null, today)).toBe(
      EventStatusValue.ONGOING,
    );
    expect(eventStatus('2026-12-13', null, today)).toBe(EventStatusValue.ENDED);
    expect(eventStatus('2026-12-15', null, today)).toBe(
      EventStatusValue.UPCOMING,
    );
  });

  it('시작일이 없으면 상태를 알 수 없다', () => {
    expect(eventStatus(null, null, today)).toBeNull();
  });
});
