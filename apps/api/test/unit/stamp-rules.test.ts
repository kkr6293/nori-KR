import { describe, expect, it } from 'vitest';
import { EventStatusValue } from '../../src/contents/event-status.js';
import { stampRefusal as refusal } from '../../src/stamps/stamp-rules.js';

// 스위치 값과 상관없이 위치 확인을 켠 상태로 검사한다.
const stampRefusal = (input: Parameters<typeof refusal>[0]) =>
  refusal({ checkLocation: true, ...input });

const place = { latitude: 37.5665, longitude: 126.978 };
const near = { latitude: 37.5668, longitude: 126.9783 };

describe('stampRefusal', () => {
  it('상시 장소는 500m 안이면 받는다', () => {
    expect(stampRefusal({ here: near, place, eventStatus: null })).toBeNull();
  });

  it('멀면 거리와 함께 거절한다', () => {
    const here = { latitude: 37.5765, longitude: 126.978 };
    expect(stampRefusal({ here, place, eventStatus: null })).toContain('1.1km');
  });

  it('행사는 진행 중일 때만 받는다', () => {
    for (const eventStatus of [
      EventStatusValue.UPCOMING,
      EventStatusValue.ENDED,
    ]) {
      expect(stampRefusal({ here: near, place, eventStatus })).not.toBeNull();
    }
    expect(
      stampRefusal({
        here: near,
        place,
        eventStatus: EventStatusValue.ONGOING,
      }),
    ).toBeNull();
  });

  it('잘못된 좌표는 거절한다', () => {
    const here = { latitude: Number.NaN, longitude: 126.978 };
    expect(stampRefusal({ here, place, eventStatus: null })).not.toBeNull();
  });

  it('위치 확인을 끄면 좌표 없이 받지만 행사 기간은 지킨다', () => {
    const off = { here: null, place: null, checkLocation: false };
    expect(refusal({ ...off, eventStatus: null })).toBeNull();
    expect(
      refusal({ ...off, eventStatus: EventStatusValue.ENDED }),
    ).not.toBeNull();
  });
});
