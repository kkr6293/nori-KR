import { EventStatusValue } from '../contents/event-status.js';
import { distanceKm, type Point } from '../contents/geo.js';

// 위치 확인 스위치. 2026-12-23 요청으로 임시로 껐다(버튼만 누르면 받는다).
// 다시 켤 때는 웹의 features/stamps/config.ts도 함께 true로 바꾼다.
export const STAMP_LOCATION_CHECK: boolean = false;

// 장소에서 이 거리 안에 있어야 도장을 받는다.
export const STAMP_RADIUS_KM = 0.5;

// 도장을 받을 수 없으면 이유를, 받을 수 있으면 null을 돌려준다.
export function stampRefusal(input: {
  // 위치를 확인하지 않을 때는 둘 다 없어도 된다.
  here: Point | null;
  place: Point | null;
  // 행사만 값이 있다. 상시 장소는 null.
  eventStatus: EventStatusValue | null;
  checkLocation?: boolean;
}): string | null {
  const { here, place, eventStatus } = input;
  if (eventStatus !== null && eventStatus !== EventStatusValue.ONGOING) {
    return '행사 기간에만 도장을 받을 수 있습니다.';
  }
  if (!(input.checkLocation ?? STAMP_LOCATION_CHECK)) return null;

  if (!place) return '위치 정보가 없는 곳입니다.';
  if (
    !here ||
    !Number.isFinite(here.latitude) ||
    !Number.isFinite(here.longitude) ||
    Math.abs(here.latitude) > 90 ||
    Math.abs(here.longitude) > 180
  ) {
    return '위치를 확인할 수 없습니다.';
  }
  const km = distanceKm(here, place);
  if (km > STAMP_RADIUS_KM) {
    const away = km < 10 ? `${km.toFixed(1)}km` : `${Math.round(km)}km`;
    return `장소에서 500m 안에 있어야 합니다. (지금 약 ${away} 떨어져 있어요)`;
  }
  return null;
}
